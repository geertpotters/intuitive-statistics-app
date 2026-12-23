d <- commandArgs(TRUE)[1]; dat <- read.csv(file.path(d, "data.csv")); res <- read.csv(file.path(d, "res.csv")); worst <- c()
for (k in unique(dat$case)) { z <- dat[dat$case == k, ]; r <- res[res$case == k, ]; js <- setNames(r$value, r$name)
  if (z$kind[1] == "nb") { p <- glm(y ~ x, poisson, z); n <- suppressWarnings(MASS::glm.nb(y ~ x, z)); a <- summary(p)$coefficients; b <- summary(n)$coefficients
    ref <- c(est = a[2,1], seP = a[2,2], seN = b[2,2], theta = n$theta, disp = deviance(p) / df.residual(p), pP = a[2,4], pN = b[2,4]) }
  else { f <- if (z$kind[1] == "binomial") glm(cbind(y, n - y) ~ x, binomial, z) else glm(y ~ x, poisson, z); a <- summary(f)$coefficients
    ref <- c(b0 = a[1,1], b1 = a[2,1], se0 = a[1,2], se1 = a[2,2], dev = deviance(f)) }
  worst <- rbind(worst, data.frame(case = k, name = names(js), rel = abs(js - ref[names(js)]) / pmax(1e-6, abs(ref[names(js)])))) }
print(aggregate(rel ~ substr(case, 1, 1) + name, worst, max)); p <- read.csv(file.path(d, "p.csv")); print(max(abs(p$p / (2 * pnorm(-p$z)) - 1))); q <- read.csv(file.path(d, "t.csv")); print(max(abs(q$t / qt(.975, q$v) - 1)))
