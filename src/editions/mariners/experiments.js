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

/* modules 2 to 5: the code of the biology edition in other words (see reword() in src/edition.js) */
{
  const FUEL = [['leaves |>', 'noon |>'], ['leaves', 'noon'], ['length_mm', 'fuel_t'], ['mislabelled twigs of 320 mm', 'typing errors: 320 instead of 32'], ['the mislabelled twig', 'a typing error'], ['Leaf length (mm)', 'Fuel consumption (t per day)'], ['square millimetres', 'square tonnes'], ['millimetres again', 'tonnes again'], ['Number of noon', 'x'], ['Number of leaves', 'Number of noon reports'], ['"mm"', '"tonnes"'], ['aes(n, mm,', 'aes(n, tonnes,'], ['Spread (mm)', 'Spread (t)']];
  reword('2.1 2.2 2.3 2.4', FUEL);
  reword('2.7', [['genes', 'spills'], ['gene = 1:500', 'spill = 1:500'], ['-gene', '-spill'], ['log_expression', 'log_litres'], ['expression', 'litres'], ['Number of genes', 'Number of spills']]);
  reword('3.2', [['degrees C', '% load'], ['temperature = 10:100', 'load = 50:100'], ['activity = 100 * exp(-(temperature - 40)^2 / (2 * 9^2)) + rnorm(n(), sd = 3)', 'sfoc = 175 + 0.02 * (load - 75)^2 + rnorm(n(), sd = 0.8)'], ['temperature', 'load'], ['activity', 'sfoc'], ['enzyme', 'engine']]);
  EXP['3.4'].r = p => { const k = +(p.slope / 10).toFixed(3); return HEAD(7) + R('make_group <- function(weather, pull_centre, margin_centre) {', '  tibble(weather, pull = rnorm(80, pull_centre, 10)) |>', `    mutate(margin = margin_centre + ${k} * (pull - pull_centre) + rnorm(80))`, '}', 'manoeuvres <- bind_rows(make_group("Calm", 40, 8),', `                        make_group("Strong wind", ${40 + 10 * p.dose}, ${8 - p.gap}))`, '',
    'cor(manoeuvres$pull, manoeuvres$margin)                            # pooled', 'manoeuvres |> summarise(r = cor(pull, margin), .by = weather)      # split', '', 'ggplot(manoeuvres, aes(pull, margin)) +', '  geom_point(aes(colour = weather)) +', '  geom_smooth(aes(colour = weather), method = "lm", formula = y ~ x, se = FALSE) +', '  geom_smooth(method = "lm", formula = y ~ x, se = FALSE, colour = "black", linetype = "dashed")'); };
  reword('4.1', [['fish', 'passages']]);
  reword('4.2 4.3 4.4 4.5', [['# cm', '# t per day'], ['plants per group', 'noon reports per coating'], ['plants', 'noon'], ['group = rep(c("a", "b")', 'coating = rep(c("a", "b")'], ['group', 'coating'], ['height', 'fuel'], ['Difference in height (cm), if nothing is going on', 'Difference in consumption (t per day), if nothing is going on'], ['study', 'trial'], ['studies', 'trials']]);
  Object.assign(TESTR, {
    T: ['engines <- tibble(oil = rep(c("old", "new"), each = 15),', '                  wear = c(rnorm(15, 60, 10), rnorm(15, 50, 10)))', 't.test(wear ~ oil, data = engines)'],
    PT: ['ships <- tibble(before = rnorm(15, 30, 3), after = before - rnorm(15, 1, 1))', 't.test(ships$after, ships$before, paired = TRUE)'],
    PW: ['ships <- tibble(before = rexp(15, 1 / 5), after = before + rexp(15, 1 / 2))', 'wilcox.test(ships$after, ships$before, paired = TRUE)'],
    MW: ['watches <- tibble(system = rep(c("a", "b"), each = 15),', '                  alarms = c(rexp(15, 1 / 5), rexp(15, 1 / 9)))', 'wilcox.test(alarms ~ system, data = watches)'],
    ANOVA: ['engines <- tibble(oil = rep(c("A", "B", "C"), each = 20),', '                  wear = c(rnorm(20, 40, 10), rnorm(20, 55, 10), rnorm(20, 60, 10)))', 'model <- aov(wear ~ oil, data = engines)', 'summary(model)', 'TukeyHSD(model)'],
    KW: ['calls <- tibble(port = rep(c("a", "b", "c"), each = 12),', '                hours = c(rexp(12, 1 / 4), rexp(12, 1 / 9), rexp(12, 1 / 6)))', 'kruskal.test(hours ~ port, data = calls)', 'pairwise.wilcox.test(calls$hours, calls$port, p.adjust.method = "BH")'],
    PEARSON: ['days <- tibble(fuel = rnorm(30, 30, 4), distance = 160 + 5.5 * fuel + rnorm(30, sd = 18))', 'cor.test(~ fuel + distance, data = days)'],
    SPEARMAN: ['sea <- tibble(depth = runif(30, 1, 40), light = exp(-depth / 8 + rnorm(30, sd = 0.3)))', 'cor.test(~ depth + light, data = sea, method = "spearman")'],
    REG: ['ships <- tibble(speed = runif(40, 13, 15), fuel = -40 + 5 * speed + rnorm(40, sd = 2))', 'summary(lm(fuel ~ speed, data = ships))'],
    CHI: ['inspected <- matrix(c(30, 10, 15, 25), nrow = 2, byrow = TRUE,', '                    dimnames = list(age = c("older", "newer"), found = c("deficiency", "none")))', 'chisq.test(inspected)'],
    FISHER: ['drills <- matrix(c(7, 1, 2, 6), nrow = 2, byrow = TRUE)', 'chisq.test(drills)$expected   # below 5, so', 'fisher.test(drills)']
  });
  reword('5.2', [['plants', 'engines'], ['light = fct_inorder(light)', 'oil = fct_inorder(oil)'], ['light', 'oil'], ['"low", "medium", "high"', '"oil A", "oil B", "oil C"'], ['growth', 'wear'], ['"Light"', '"Cylinder oil"'], ['Growth (cm)', 'Liner wear (µm per 1000 h)']]);
  reword('5.3', [['traps', 'calls'], ['site', 'port'], ['count', 'hours']]);
  reword('5.4', [['flowers', 'inspected'], ['habitat = c("sunny", "shady")', 'age = c("older", "newer")'], ['colour = c("purple", "white")', 'found = c("deficiency", "none")'], ['habitat', 'age'], ['fill = colour', 'fill = found'], ['Share of the plants', 'Share of the ships']]);
  reword('5.5', [['fish_per_group', 'ships_per_group'], ['zebrafish', 'noon'], ['readings', 'reports'], ['"control", "drug"', '"none", "additive"'], ['heart_rate', 'fuel_per_nm'], ['own_rate', 'own_level'], ['the drug does', 'the additive does'], ['every reading counts as a fish', 'every noon report counts as a ship'], ['one reading per group', 'one noon report per group'], ['one value per fish', 'one value per ship'], ['one fish per group', 'one ship per group'], ['per_fish', 'per_ship'], ['fish', 'ship']]);
}
/* modules 6 to 8 */
{
  reword('6.1 6.2', [['fish', 'calls'], ['body_length', 'hours'], ['clutch_size', 'moves']]);
  EXP['6.3'].r = p => HEAD(32) + R('calibration <- tibble(level = rep(seq(0, 12, by = 2), each = 2),     # m', `                      current = 4 + 1 * level + rnorm(14, sd = ${p.sd}))   # mA`, '', 'fit <- lm(current ~ level, data = calibration)', 'summary(fit)          # the intercept is the signal of an empty tank', '', '# from current back to level', `unknown <- ${EXP['6.3'].abs(p.c, p.world).toFixed(2)}`, '(unknown - coef(fit)[1]) / coef(fit)[2]', 'unknown > max(calibration$current)   # TRUE? Then measure in another way', '', 'ggplot(calibration, aes(level, current)) +', '  geom_point(size = 3) +', '  geom_smooth(method = "lm", formula = y ~ x)');
  reword('6.5', [['mammals <- tibble(mass = 10^runif(60, -1, 3),                     # 0.1 g to 1 kg', 'ships <- tibble(displacement = 10^runif(60, 1, 5),                     # 10 to 100 000 t'], ['mammals', 'ships'], ['Body mass (g)', 'Displacement (t)'], ['Metabolic rate', 'Power at 12 knots (kW)'], ['mass', 'displacement'], ['rate', 'power']]);
  reword('6.6', [['body_size', 'displacement'], ['body size', 'the displacement'], ['treatment', 'waves'], ['response', 'power']]);
  reword('6.7', [['runif(50, 0, ', 'runif(50, 1, '], ['from 1 g to 50 g', 'from 10 t to 50 t'], ...[100, 200, 500, 1000].map(v => [`from 1 g to ${v} g`, `from 10 t to ${v} t`]), ['mass^0.75', 'displacement^0.67'], ['mammals', 'ships'], ['mass', 'displacement'], ['rate', 'power']]);
  reword('7.1', [['yield', 'moves'], ['group', 'software'], ['"control", "treated"', '"old", "new"']]);
  reword('7.3', [['genes that truly change', 'channels that truly change'], ['genes', 'channels'], ['gene', 'channel'], ['control', 'healthy'], ['tumour', 'faulty']]);
  reword('7.4', [['plants per group; the treatment does', 'ships per group; the additive does'], ['plant %% 2', 'ship %% 2'], ['plot = plant %% 3', 'route = ship %% 3'], ['plant', 'ship'], ['all plants', 'all ships'], ['plants', 'ships'], ['treatment', 'additive'], ['species', 'engine'], ['paste("plot", plot)', 'paste("route", route)'], ['plot))', 'route))'], ['trait', 'measured'], ['height:seeds', 'fuel:soot'], ['height', 'fuel'], ['leaves', 'exhaust'], ['seeds', 'soot'], ['story', 'story']]);
  reword('7.5', [['patients', 'engines'], ['"control", "treated"', '"default", "new"'], ['group', 'setting'], ['pressure', 'temperature'], ['mm Hg', 'degrees']]);
  const panels = R('panels <- tibble(', '  coating = rep(c("Standard", "Treatment 1", "Treatment 2"), each = 10),', ...STORY.three.data.map((d, i) => (i ? '            ' : '  creep = c(') + vec(d, 2).slice(2, -1) + (i < 2 ? ',' : '))')));
  EXP['8.1'].r = () => R('library(tidyverse)', '', panels, '', '# 3. explore', 'panels |>', '  summarise(n = n(), mean = mean(creep), median = median(creep), sd = sd(creep), .by = coating)', 'ggplot(panels, aes(coating, creep)) +', '  geom_boxplot(outlier.shape = NA) +', '  geom_jitter(width = 0.12) +', '  labs(x = NULL, y = "Rust creep (mm)")', '', '# 4. check', 'model <- aov(creep ~ coating, data = panels)', 'plot(model, which = 1)', 'plot(model, which = 2)', '', '# 5. test', 'summary(model)', '', '# 6. interpret', 'TukeyHSD(model)');
  EXP['8.2'].r = p => HEAD(52) + R(`relevant <- ${p.need}      # t per day, decided before the trial`, `trial <- tibble(propeller = rep(c("old", "new"), each = ${p.n}),`, `                fuel = c(rnorm(${p.n}, 30, 1), rnorm(${p.n}, ${+(30 - p.d).toFixed(2)}, 1))) |>`, '  mutate(propeller = fct_inorder(propeller))', '', 'result <- t.test(fuel ~ propeller, data = trial)   # old minus new', 'result$p.value                 # is it real?', 'result$conf.int                # how large can the saving be?', 'result$conf.int[1] >= relevant # certainly large enough?', 'result$conf.int[2] < relevant  # certainly too small?');
}
/* modules 10 to 13 */
const SHIPS_R = ['set.seed(64)     # 150 invented ships', 'make <- function(kind, length, sd, per_beam, per_draught, fullness, speed) {', '  tibble(kind,', '         length = rnorm(50, length, sd),                  # m', '         beam = length / rnorm(50, per_beam, 0.3),        # m', '         draught = length / rnorm(50, per_draught, 0.9),  # m', '         deadweight = length * beam * draught * fullness * rnorm(50, 1, 0.05),  # t', '         speed = rnorm(50, speed, 0.8))                   # knots', '}', 'ships <- bind_rows(make("bulk carrier", 215, 12, 6.2, 15.6, 0.73, 14.1),', '                   make("tanker", 226, 13, 5.8, 16, 0.71, 14.6),', '                   make("container ship", 265, 14, 7.4, 21.5, 0.54, 21.5))'];
{
  reword('10.1', [['samples', 'panels'], ['treatment', 'coating'], ['value', 'creep']]);
  reword('10.2', [['wells', 'bottles'], ['animals', 'engines'], ['per_animal', 'per_engine'], ['animal', 'engine'], ['plate', 'oil'], ['ct', 'iron']]);
  reword('10.3', [['plates', 'officers'], ['treatment', 'display'], ['value', 'score']]);
  reword('10.4', [['"WT", "mutant"', '"busy", "idle"'], ['"mutant"', '"idle"'], ['"vehicle", "drug"', '"old", "new"'], ['"drug"', '"new"'], ['genotype', 'use'], ['treatment', 'coating'], ['expression', 'extra_fuel'], ['cells', 'ships']]);
  const old2 = EXP['11.2'].r, col = 'as_tibble(pca$x) |>';
  EXP['11.2'].r = p => p.data === 'iris' ? R('library(tidyverse)', ...SHIPS_R, '', 'pca <- prcomp(select(ships, beam, draught, length, speed), scale. = TRUE)', 'summary(pca)', 'pca$rotation[, 1:2]        # the loadings', '', col, '  mutate(kind = ships$kind) |>', `  ggplot(aes(PC1, PC2${p.lab === 'yes' ? ', colour = kind' : ''})) +`, '  geom_point(size = 2)') : old2(p);
  EXP['11.3'].r = p => R('library(tidyverse)', ...SHIPS_R, '', 'measured <- ships |>', '  select(beam, draught, length, speed) |>', `  mutate(length = length * ${STORY.flora.unit[p.unit]})      # now in ${p.unit === 'ft' ? 'feet' : p.unit}`, '', 'measured |> summarise(across(everything(), sd))', '', `pca <- prcomp(measured, scale. = ${p.sc === 'yes' ? 'TRUE' : 'FALSE'})`, 'summary(pca)', 'pca$rotation[, 1]^2      # the share of each variable in PC1', '', col, '  mutate(kind = ships$kind) |>', '  ggplot(aes(PC1, PC2, colour = kind)) +', '  geom_point(size = 2)');
  reword('11.2 11.4', [['tumour', 'faulty'], ['expr', 'signals'], ['genes', 'sensors'], ['batch', 'logger'], ['"run 1", "run 2"', '"logger 1", "logger 2"'], ['"run 2"', '"logger 2"'], ['group in its own run', 'group on its own logger'], ['both groups in both runs', 'both groups on both loggers']]);
  reword('12.1', [['mice', 'calls'], ['group', 'terminal'], ['"control", "treated"', '"north", "south"'], ['weight', 'hours']]);
  reword('12.2', [['a file as it comes from the laboratory', 'a file as it comes from the store room'], ['"gene,count", "SEPT2,31", "MARCH1,7"', '"tag,count", "SEP2,31", "MAR1,7"'], ['genes are text', 'tags are text'], ['genes.csv', 'parts.csv'], ['names that', 'tags that'], ['genes', 'parts'], ['gene', 'tag']]);
  reword('12.3', [['"dead?"', '"blocked?"'], ['"chalk", 1', '"fore",  1'], ['"sand",  3', '"aft",   3'], ['~soil,   ~plant, ', '~place,  ~well,  '], ['soil', 'place'], ['plant', 'well'], ['height_cm', 'depth_cm']]);
  reword('13.1 13.2 13.3 13.4', [['"low"', '"slow"'], ['"high"', '"fast"'], ['"poor"', '"even"'], ['"rich"', '"stern"'], ['nutrient level', 'trim'], ['nutrient', 'trim'], ['water', 'speed'], ['biomass', 'fuel'], ['plants', 'voyages'], ['plant', 'voyage']]);
}
/* modules 14 to 19 */
{
  reword('14.1 14.2 14.3 14.5', [['fish <- tibble', 'ships <- tibble'], ['data = fish', 'data = ships'], ['fish |>\n', 'ships |>\n'], ['tibble(fish = c(', 'tibble(ships = c('], ['per fish, very unequal', 'per ship, very unequal'], ['every fish is measured with and without the drug', 'every ship is followed with the old and the new coating'], ['every reading counts as a fish', 'every noon report counts as a ship'], ['which readings belong together', 'which reports belong together'], ['one reading costs 1, one fish costs', 'a reading takes 1 hour, one ship takes'], ['one fish per group: 0', 'one ship per group: 0'], ['"control", "drug"', '"current", "new"'], ['"drug"', '"new"'], ['treatment', 'coating'], ['heart_rate', 'fuel'], ['fish', 'ship']]);
  reword('14.4', [['flies', 'officers'], ['subjects', 'officers'], ['subject', 'officer'], ['treated', 'trained'], ['success', 'passed']]);
  reword('15.1 15.2 15.3', [['what did not germinate', 'what did not fail'], ['Proportion not yet germinated', 'Proportion still working'], ['untreated against primed', 'new against current'], ['"primed", "untreated"', '"current", "new"'], ['seeds', 'seals'], ['true_day', 'true_month'], ['day', 'month'], ['Day', 'Month'], ['germinated', 'failed'], ['treatment', 'type']]);
  reword('15.4', [['just before death', 'just before it fails'], ['animals', 'seals'], ['sick_leave', 'leaking'], ['removed', 'replaced'], ['death', 'failure'], ['died', 'failed'], ['day', 'month']]);
  reword('17.1', [['genes', 'sensors'], ['gene', 'sensor'], ['six time points', 'six hours'], ['time', 'hour'], ['expression', 'reading']]);
  reword('17.3', [['zones (mm) of three strains', 'concentrations (mg/kg) in three oils'], ['strain', 'origin'], ['zones', 'markers'], ['isolate', 'sample']]);
  reword('17.6', [['200 cells, 50 genes', '200 engines, 50 channels'], ['"marker genes"', '"symptoms"'], ['cells', 'engines'], ['genes', 'channels'], ['gene', 'channel']]);
  const cut = (id, f) => { const old = EXP[id].r; EXP[id].r = (p, s) => p.data !== 'iris' ? old(p, s) : f(old(p, s), p); }, ship4 = 'measured <- scale(select(ships, beam, draught, length, speed))';
  cut('17.2', t => t.replace("set.seed(75)", SHIPS_R.join('\n') + '\n\nset.seed(75)').replace(/measured <- iris[^]*?species\n/, ship4 + '     # four measurements, no types\n').replace('iris$Species)', 'ships$kind)').replace('at the species', 'at the types'));
  cut('17.5', t => t.replace("set.seed(79)", SHIPS_R.join('\n') + '\n\nset.seed(79)').replace('measured <- scale(iris[, 1:4])', ship4));
  const OLDNEW = [['control   ', 'new_coating'], ['fertilised', 'old_coating'], ['control', 'new_coating']];
  reword('18.1 18.2', [['your number of plants', 'your number of ships'], ['plants', 'ships'], ['labs', 'companies']]);
  reword('18.3', [['two treatments, one control', 'two new coatings, one old'], ['seedlings', 'voyages'], ['pot', 'ship']]);
  reword('18.4', [['n_fish', 'n_ships'], ['n_readings', 'n_reports'], ['reading', 'report'], ['a fish mean behaves like a pot mean', 'use the standard deviation of a ship mean'], ['fish', 'ship'], ['drugTRUE', 'new_coatingTRUE'], ['drug', 'new_coating'], ['heart_rate', 'fuel']]);
  reword('18.5 18.6', [...OLDNEW, ['studies', 'trials'], ['study', 'trial']]);
  reword('19.1', [['the share of infected ducks', 'the share of real fires'], ['one positive test after the other', 'one alarm after the other'], ['test', 'detector']]);
  reword('19.2', [['earlier seeds', 'earlier starts'], ['germinated', 'successful']]);
  reword('19.3', [['"Control", "Fertilised"', '"New", "Old"'], ['treatmentFertilised', 'coatingOld'], ['growth', 'trial'], ['treatment', 'coating'], ['height', 'fuel']]);
  reword('19.4', [['groups test a product', 'manufacturers test a product']]);
  reword('19.5', [['seeds germinated', 'starts were successful']]);
}
