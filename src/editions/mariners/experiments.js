/* The mariners edition: the R code in the words of the story, and the experiments that only this edition has. */
'use strict';
{
  const RIVER = { normal: sd => `rnorm(20000, mean = 390, sd = ${sd})`, skew: sd => `390 + ${sd} * (rgamma(20000, shape = 2) - 2) / sqrt(2)`, two: sd => `390 + ${sd} * (sample(c(-0.9, 0.9), 20000, replace = TRUE) + rnorm(20000, sd = sqrt(0.19)))` };
  EXP['1.1'].r = p => HEAD(1) + R('passages <- rnorm(300, mean = 390, sd = 60)   # every passage, in minutes', 'mean(passages)', '', `one_sample <- sample(passages, size = ${p.n})    # one page of the notebook`, 'mean(one_sample)', '',
    '# take twenty samples', 'samples <- tibble(sample = 1:20) |>', `  mutate(mean_duration = map_dbl(sample, \\(i) mean(sample(passages, ${p.n}))))`, '',
    'ggplot(samples, aes(x = mean_duration, y = 0)) +', '  geom_point(colour = "orange", size = 3) +', '  geom_vline(xintercept = mean(passages), colour = "blue") +', '  labs(x = "Mean duration per sample (min)", y = NULL)');
  EXP['1.2'].r = p => HEAD(1) + R(`passages <- ${RIVER[p.shape](p.sd)}`, '', 'samples <- tibble(sample = 1:2000) |>', `  mutate(mean_duration = map_dbl(sample, \\(i) mean(sample(passages, ${p.n}))))`, '',
    'sd(passages)                # how much the passages differ', 'sd(samples$mean_duration)   # how much the means differ', `sd(passages) / sqrt(${p.n})${' '.repeat(Math.max(1, 8 - String(p.n).length))}# the same, from the formula`, '',
    'ggplot(samples, aes(mean_duration)) +', '  geom_histogram(bins = 40, fill = "orange") +', '  labs(x = "Mean duration per sample (min)", y = "Number of samples")');
  EXP['1.3'].r = p => HEAD(1) + R('passages <- rnorm(20000, mean = 390, sd = 60)', `preference <- ${p.k}   # 0 = every ship has the same chance`, `n <- ${p.n}`, '',
    'all_ships <- sample(passages, n, replace = TRUE)', 'large_ships <- sample(passages, n, replace = TRUE,', '                      prob = exp(preference * (passages - 390) / 60))', '',
    'running <- tibble(noted = 1:n,', '                  fair = cummean(all_ships),', '                  selective = cummean(large_ships)) |>', '  pivot_longer(-noted, names_to = "source", values_to = "estimate")', '',
    'ggplot(running, aes(noted, estimate, colour = source)) +', '  geom_line() +', '  geom_hline(yintercept = mean(passages), linetype = "dashed") +', '  scale_x_log10() +', '  labs(x = "Passages noted", y = "Estimated mean duration (min)")');
  EXP['1.4'].r = p => HEAD(1) + R(`bias <- ${+(10 * p.bias).toFixed(1)}      # metres, to the east and to the north`, `spread <- ${+(10 * p.sd).toFixed(1)}`, '', `fixes <- tibble(east = rnorm(${p.n}, mean = bias, sd = spread),`, `                north = rnorm(${p.n}, mean = bias, sd = spread))`, '',
    'fixes |>', '  summarise(off_position = sqrt(mean(east)^2 + mean(north)^2),   # accuracy', '            spread = sqrt((var(east) + var(north)) / 2))         # precision', '',
    'ggplot(fixes, aes(east, north)) +', '  geom_point(colour = "orange", size = 3) +', '  annotate("point", x = 0, y = 0, shape = 3, size = 6) +', '  coord_equal(xlim = c(-60, 60), ylim = c(-60, 60))');
  EXP['9.1'].r = p => HEAD(1) + R(`transfers <- tibble(waves = seq(0, 5, by = 0.5), n = ${p.n}) |>`, '  mutate(boarded = rbinom(n(), size = n, prob = plogis(6 - 2 * waves)))', '',
    'fit <- glm(cbind(boarded, n - boarded) ~ waves, family = binomial, data = transfers)', 'summary(fit)', 'exp(coef(fit)["waves"])           # odds ratio per metre', '-coef(fit)[1] / coef(fit)[2]      # H50', '',
    '# your own curve (orange) and the best fit (blue)', 'ggplot(transfers, aes(waves, boarded / n)) +', '  geom_point(size = 3) +', `  geom_function(fun = \\(x) plogis(${p.b0} + ${p.b1} * x), colour = "orange") +`,
    '  geom_function(fun = \\(x) plogis(coef(fit)[1] + coef(fit)[2] * x), colour = "blue") +', '  ylim(0, 1) +', '  labs(x = "Significant wave height (m)", y = "Proportion of transfers that go ahead")');
  EXP['9.4'].r = p => HEAD(1) + R(`inspections <- tibble(age = rep(c("Newer", "Older"), each = ${p.n})) |>`, `  mutate(deficiencies = rpois(n(), lambda = if_else(age == "Older", ${p.l1}, ${p.l0})))`, '', 'inspections |>', '  summarise(mean = mean(deficiencies), variance = var(deficiencies), .by = age)', '',
    ...(p.model === 'normal' ? ['fit <- lm(deficiencies ~ age, data = inspections)', 'cbind(difference = coef(fit), confint(fit))   # so many more'] : ['fit <- glm(deficiencies ~ age, family = poisson, data = inspections)', 'exp(cbind(rate_ratio = coef(fit), confint.default(fit)))   # so many times as many', 'deviance(fit) / df.residual(fit)   # near 1: no overdispersion']), '',
    'ggplot(inspections, aes(deficiencies, fill = age)) +', '  geom_bar() +', '  facet_wrap(~ age, ncol = 1) +', '  labs(x = "Deficiencies per inspection", y = "Number of inspections")');
  EXP['9.5'].r = p => HEAD(1) + R(`watches <- tibble(system = rep(c("before", "after"), each = ${p.n})) |>`, '  mutate(system = fct_inorder(system),', `         mu = if_else(system == "after", 8 * ${p.rr}, 8),`, `         alarms = rnbinom(n(), size = ${p.th}, mu = mu))   # size is theta`, '',
    'fit_poisson <- glm(alarms ~ system, family = poisson, data = watches)', 'fit_nb <- MASS::glm.nb(alarms ~ system, data = watches)', '',
    'deviance(fit_poisson) / df.residual(fit_poisson)   # well above 1: overdispersed', 'summary(fit_poisson)$coefficients   # compare the standard errors', 'summary(fit_nb)$coefficients', 'fit_nb$theta', '',
    'ggplot(watches, aes(system, alarms)) +', '  geom_jitter(width = 0.1, height = 0) +', '  labs(x = NULL, y = "Alarms per watch")');

  /* real data: MASS::ships, summed per group (rows without months of service left out) */
  const FLEET = {
    type: [['A', 42, 9489], ['B', 253, 138317], ['C', 12, 6193], ['D', 17, 4444], ['E', 32, 5131]]
  };
  EXP['9.6'] = {
    params: { see: { opts: ['count', 'service', 'rate'], def: 'count' } }, acts: [],
    run(act, s) { s.m.d = FLEET.type.map(([k, y, t]) => ({ k, y, t, r: 1000 * y / t, lo: 1000 * y / t * Math.exp(-1.96 / Math.sqrt(y)), hi: 1000 * y / t * Math.exp(1.96 / Math.sqrt(y)) })); },
    draw(s, w) {
      const { see } = s.p, d = s.m.d, L = labs('9.6'), val = { count: v => v.y, service: v => v.t / 1000, rate: v => v.r }[see], top = Math.max(...d.map(v => see === 'rate' ? v.hi : val(v)));
      const p = new Plot({ w, h: Math.max(300, Math.round(w * .46)), x: [-.6, 4.6], y: [0, top * 1.12], mt: 34 }), bw = (p.sx(1) - p.sx(0)) * .62, best = Math.max(...d.map(val));
      p.axes({ xl: L('x'), yl: L('y.' + see), xt: [0, 1, 2, 3, 4], fx: i => d[i].k });
      d.forEach((v, i) => {
        const y = p.sy(val(v)), c = val(v) === best ? 'orange' : 'blue';
        p.add(`<rect class="bar ${c}" x="${(p.sx(i) - bw / 2).toFixed(1)}" y="${y.toFixed(1)}" width="${bw.toFixed(1)}" height="${(p.y0 - y).toFixed(1)}" data-tip="${esc(L('pt', { k: v.k, y: v.y, t: v.t, r: f1(v.r) }))}"/>`);
        if (see === 'rate') p.path([[i, v.lo], [i, v.hi]], 'line ink');
      });
      return p.svg(L('y.' + see)) + legend(['orange', L('most')], ...(see === 'rate' ? [['line ink', L('ci')]] : []));
    },
    read: s => { const by = f => s.m.d.reduce((a, b) => f(b) > f(a) ? b : a).k, B = s.m.d[1], E = s.m.d[4], h = s.p.see !== 'rate'; return [['most', by(v => v.y), 'orange'], ['sea', by(v => v.t)], ['worst', h ? T('exp.9.6.lab.look') : by(v => v.r)], ['ratio', h ? T('exp.9.6.lab.look') : f2(E.r / B.r), 'ink']]; },
    r: () => R('library(tidyverse)', '', 'ships <- MASS::ships |>', '  filter(service > 0)   # months of service', '', 'per_type <- ships |>', '  summarise(incidents = sum(incidents), service = sum(service), .by = type) |>', '  mutate(rate = 1000 * incidents / service)   # per 1000 months', 'per_type', '',
      '# the same question in a model: the exposure goes in as an offset', 'fit <- glm(incidents ~ type + factor(year) + factor(period) + offset(log(service)),', '           family = poisson, data = ships)', 'exp(coef(fit))   # rate ratios, compared with type A', '',
      'ggplot(per_type, aes(type, rate)) +', '  geom_col(fill = "steelblue") +', '  labs(x = "Type of ship", y = "Damage incidents per 1000 months of service")')
  };
}
