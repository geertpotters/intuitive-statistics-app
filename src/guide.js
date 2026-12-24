/* "Which test do I use?": questions about the design and the data that lead to a method, its module and its R code.
   To add a method: a leaf in GO, its experiments in LEAF, its code in LEAFR, and its texts in lang/<code>-tools.js (guide.leaf). */
'use strict';
const GUIDE = {
  start: 'aim',
  /* question: { answer: next question, or a method in capitals } */
  go: {
    aim: { compare: 'cwhat', relate: 'rwhat', many: 'mwhat', plan: 'POWER', belief: 'BAYES' }, mwhat: { view: 'PCA', groups: 'CLUSTER' },
    cwhat: { number: 'factors', yesno: 'crep', count: 'corep', time: 'SURV' },
    factors: { one: 'nrep', two: 'trep' }, nrep: { once: 'groups', pair: 'pshape', more: 'LMM' }, trep: { once: 'TWOWAY', more: 'LMM' },
    groups: { two: 'shape2', more: 'shape3' }, shape2: { normal: 'T', skew: 'MW', odd: 'PERM' }, shape3: { normal: 'ANOVA', skew: 'KW' }, pshape: { normal: 'PT', skew: 'PW' },
    crep: { once: 'cells', more: 'GLMM' }, cells: { big: 'CHI', small: 'FISHER' }, corep: { once: 'spread', more: 'CMM' }, spread: { same: 'POIS', wide: 'NB' },
    rwhat: { number: 'raim', yesno: 'lrep', count: 'corep', time: 'COX' }, raim: { strength: 'line', predict: 'rrep' }, line: { straight: 'PEARSON', bent: 'SPEARMAN' },
    rrep: { once: 'npred', more: 'LMM' }, npred: { one: 'curve', more: 'MREG' }, curve: { straight: 'REG', power: 'POWERLAW' }, lrep: { once: 'LOGIT', more: 'GLMM' }
  },
  leaf: { T: ['4.2', '4.1', '4.3'], PT: ['5.1'], PW: ['5.3'], MW: ['5.3'], PERM: ['16.2', '16.1'], ANOVA: ['5.2'], KW: ['5.3'], TWOWAY: ['13.1', '13.2', '13.3', '10.4'], LMM: ['14.2', '14.3', '14.1', '5.5'], CHI: ['5.4'], FISHER: ['5.4'], GLMM: ['14.4'], POIS: ['9.4'], NB: ['9.5', '9.4'], CMM: ['14.2', '9.5'],
    SURV: ['15.3', '15.1', '15.2'], COX: ['15.3'], PEARSON: ['3.1', '3.2'], SPEARMAN: ['3.2', '3.1'], REG: ['6.2', '6.4', '6.1'], MREG: ['6.6'], POWERLAW: ['6.5'], LOGIT: ['9.1', '9.2'], PCA: ['11.1', '11.2', '11.3'], CLUSTER: ['17.2', '17.3', '17.4', '17.1'], POWER: ['18.3', '18.1', '18.4', '4.4', '10.2'], BAYES: ['19.3', '19.2', '19.4'] },
  /* views of the page "Your data" that carry out the method */
  own: { T: 'compare', MW: 'compare', ANOVA: 'compare', KW: 'compare', PERM: 'shuffle', TWOWAY: 'twoway', LMM: 'repeat', PT: 'repeat', CHI: 'counts', FISHER: 'counts', SURV: 'survival', PEARSON: 'relate', SPEARMAN: 'relate', REG: 'relate', POWERLAW: 'relate', LOGIT: 'yesno', PCA: 'many' },
  r: {
    T: ['t.test(y ~ group, data = my_data)              # Welch: no equal variances needed'],
    PT: ['# one row per individual, a column for each condition', 't.test(my_data$after, my_data$before, paired = TRUE)'],
    PW: ['# one row per individual, a column for each condition', 'wilcox.test(my_data$after, my_data$before, paired = TRUE)'],
    MW: ['wilcox.test(y ~ group, data = my_data)'],
    PERM: ['difference <- function(g) diff(tapply(my_data$y, g, median))', 'observed <- difference(my_data$group)', 'shuffled <- replicate(5000, difference(sample(my_data$group)))', 'mean(abs(shuffled) >= abs(observed))           # p-value'],
    ANOVA: ['model <- aov(y ~ group, data = my_data)', 'summary(model)                                 # a difference somewhere?', 'TukeyHSD(model)                                # where?', 'plot(model, which = 1:2)                       # check the residuals'],
    KW: ['kruskal.test(y ~ group, data = my_data)', 'pairwise.wilcox.test(my_data$y, my_data$group, p.adjust.method = "BH")'],
    TWOWAY: ['model <- aov(y ~ a * b, data = my_data)', 'summary(model)                                 # read the line a:b first', 'interaction.plot(my_data$a, my_data$b, my_data$y)', '', '# unequal numbers per combination: car::Anova(model, type = 2)', '# if the interaction matters: emmeans::emmeans(model, pairwise ~ a | b)'],
    LMM: ['library(lmerTest)                              # lme4, with p-values', '', 'model <- lmer(y ~ group + (1 | individual), data = my_data)', 'summary(model)', '# every individual measured under each condition? Then also try', '# lmer(y ~ group + (1 + group | individual), data = my_data)'],
    CHI: ['counts <- table(my_data$group, my_data$outcome)', 'test <- chisq.test(counts)', 'test', 'test$expected                                  # all about 5 or more?'],
    FISHER: ['counts <- table(my_data$group, my_data$outcome)', 'fisher.test(counts)'],
    GLMM: ['library(lme4)', '', 'model <- glmer(outcome ~ x + (1 | individual), family = binomial, data = my_data)', 'summary(model)', 'exp(fixef(model))                              # odds ratios'],
    POIS: ['model <- glm(count ~ x, family = poisson, data = my_data)', 'summary(model)', 'exp(coef(model))                               # rate ratios', 'deviance(model) / df.residual(model)           # far above 1? Then negative binomial'],
    NB: ['model <- MASS::glm.nb(count ~ x, data = my_data)', 'summary(model)', 'exp(coef(model))                               # rate ratios'],
    CMM: ['library(lme4)', '', 'model <- glmer(count ~ x + (1 | individual), family = poisson, data = my_data)', 'summary(model)', '# counts that vary too much: glmer.nb(count ~ x + (1 | individual), data = my_data)'],
    SURV: ['library(survival)', '', '# event: 1 = it happened, 0 = not yet when you stopped looking', 'plot(survfit(Surv(time, event) ~ group, data = my_data))', 'survdiff(Surv(time, event) ~ group, data = my_data)      # log-rank test', 'exp(coef(coxph(Surv(time, event) ~ group, data = my_data)))   # hazard ratio'],
    COX: ['library(survival)', '', '# event: 1 = it happened, 0 = not yet when you stopped looking', 'model <- coxph(Surv(time, event) ~ x, data = my_data)', 'summary(model)                                 # exp(coef) is the hazard ratio', 'cox.zph(model)                                 # does the ratio stay the same over time?'],
    PEARSON: ['cor.test(~ x + y, data = my_data)'], SPEARMAN: ['cor.test(~ x + y, data = my_data, method = "spearman")'],
    REG: ['model <- lm(y ~ x, data = my_data)', 'summary(model)', 'confint(model)', 'plot(model, which = 1:2)                       # check the residuals'],
    MREG: ['model <- lm(y ~ x1 + x2, data = my_data)       # the effect of x1 with x2 held constant', 'summary(model)', 'confint(model)', 'plot(model, which = 1:2)                       # check the residuals'],
    POWERLAW: ['model <- lm(log10(y) ~ log10(x), data = my_data)', 'summary(model)                                 # the slope is the exponent', 'confint(model)', 'plot(model, which = 1:2)                       # check the residuals'],
    LOGIT: ['model <- glm(outcome ~ x, family = binomial, data = my_data)   # outcome: 0 or 1', 'summary(model)', 'exp(coef(model))                               # odds ratios', '-coef(model)[1] / coef(model)[2]               # x at which half of them respond'],
    PCA: ['pca <- my_data |>', '  select(where(is.numeric)) |>', '  prcomp(scale. = TRUE)', 'summary(pca)                                   # share of the variance', 'biplot(pca)'],
    CLUSTER: ['measured <- my_data |>', '  select(where(is.numeric)) |>', '  scale()                                       # skip this if all units are the same', '', 'tree <- hclust(dist(measured), method = "ward.D2")', 'plot(tree)', 'groups <- kmeans(measured, centers = 3, nstart = 25)', '', 'gap <- cluster::clusGap(measured, kmeans, K.max = 6, B = 100, nstart = 25)', 'print(gap, method = "firstSEmax")              # could the answer be 1?'],
    BAYES: ['library(rstanarm)', '', 'fit <- stan_glm(y ~ group, data = my_data,', '                prior = normal(0, 5))           # what you find plausible beforehand', 'posterior_interval(fit, prob = 0.95)            # credible interval', '', 'draws <- as.data.frame(fit)[[2]]                # plausible values of the effect', 'mean(draws > 2)                                 # probability of more than 2'],
    POWER: ['# n per group for a difference of 2, with a standard deviation of 3', 'power.t.test(delta = 2, sd = 3, power = 0.8)', '', '# or: what can you still detect with 15 per group?', 'power.t.test(n = 15, sd = 3, power = 0.8)$delta']
  }
};
let G = []; /* the answers so far: [question, answer] */
const gT = (k, v) => T('guide.' + k, v), gE = (k, v) => esc(gT(k, v));
function guideWalk() { const o = []; let at = GUIDE.start; for (;;) { if (!GUIDE.go[at]) return { o, leaf: at }; o.push(at); const a = G.find(g => g[0] === at); if (!a || !GUIDE.go[at][a[1]]) return { o, leaf: null }; at = GUIDE.go[at][a[1]]; } }
PAGES.guide = q => {
  const path = (new URLSearchParams(q).get('a') || '').split('.').filter(Boolean); G = []; let at = GUIDE.start; for (const a of path) { if (!GUIDE.go[at] || !GUIDE.go[at][a]) break; G.push([at, a]); at = GUIDE.go[at][a]; }
  document.title = gT('title'); $('main').innerHTML = `<div class="wrap narrow"><h1>${gE('title')}</h1><p class="lead">${gE('lead')}</p><div id="guide"></div></div>`; guideDraw();
};
function guideDraw() {
  const { o, leaf } = guideWalk(); let h = '<ol class="tree">' + o.map(k => `<li><p>${gE('ask.' + k)}</p>${T('guide.hint.' + k) === 'guide.hint.' + k ? '' : `<p class="hint">${gE('hint.' + k)}</p>`}<div class="opts">${Object.keys(GUIDE.go[k]).map(a => { const on = G.some(g => g[0] === k && g[1] === a); return `<button type="button" class="opt${on ? ' on' : ''}" data-guide="${k}:${a}" aria-pressed="${on}">${gE(`say.${k}.${a}`)}</button>`; }).join('')}</div></li>`).join('') + '</ol>';
  if (leaf) {
    const own = GUIDE.own[leaf];
    h += `<section class="card leaf" id="leaf" tabindex="-1"><h2>${gE(`leaf.${leaf}.name`)}</h2><p>${gE(`leaf.${leaf}.what`)}</p><h3>${gE('check')}</h3><p>${gE(`leaf.${leaf}.check`)}</p><h3>${gE('other')}</h3><p>${gE(`leaf.${leaf}.other`)}</p>
      <h3>${gE('see')}</h3><ul class="see">${GUIDE.leaf[leaf].map(i => `<li><a href="${href(i)}">${i} ${esc(T(`exp.${i}.title`))}</a></li>`).join('')}</ul>${own ? `<p><a class="btn main" href="#data?view=${own}">${gE('own')}</a></p>` : ''}${leaf === 'POWER' ? `<p><a class="btn main" href="#power">${gE('calc')}</a></p>` : ''}
      <h3>${gE('code')}</h3><p>${gE('names')}</p><pre id="rcode" tabindex="0">${esc(R('library(tidyverse)', '', 'my_data <- read_csv("my_data.csv")', '', ...GUIDE.r[leaf]).replace(/\bindividual\b/g, STORY.who).replace('my_data <- read_csv("my_data.csv")\n\n# n per', '# n per'))}</pre><button type="button" class="btn" data-copy="rcode">${U('copy')}</button></section>
      <p class="tools"><button type="button" class="plain" data-guide="clear">${gE('clear')}</button></p>`;
  }
  $('#guide').innerHTML = h;
}
document.addEventListener('click', e => {
  const c = e.target.closest('[data-copy]'); if (c) copy(document.getElementById(c.dataset.copy).textContent, c);
  const b = e.target.closest('[data-guide]'); if (!b) return; const [k, a] = b.dataset.guide.split(':');
  if (k === 'clear') G = []; else { const i = guideWalk().o.indexOf(k), keepers = guideWalk().o.slice(0, i); G = G.filter(g => keepers.includes(g[0])); G.push([k, a]); }
  const p = G.map(g => g[1]).join('.'); if (web || window.SINGLE) try { history.replaceState(null, '', '#guide' + (p ? '?a=' + p : '')); } catch (x) { /* not possible in every embedded view */ }
  guideDraw(); if (k === 'clear') { scrollTo(0, 0); return; } const { leaf } = guideWalk(), f = leaf ? $('#leaf') : $(`[data-guide="${b.dataset.guide}"]`); f.focus({ preventScroll: true }); const n = leaf ? f : $('.tree li:last-child'); if (n.getBoundingClientRect().bottom > innerHeight) n.scrollIntoView({ block: leaf ? 'start' : 'nearest', behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' });
});
