import { Calculator } from "lucide-react";
import { SiGithub, SiX } from "react-icons/si";

export function Footer() {
  const year = new Date().getFullYear();
  const hostname = encodeURIComponent(window.location.hostname);
  const caffeineUrl = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${hostname}`;

  return (
    <footer className="bg-card border-t border-border" id="about">
      <div className="max-w-[1200px] mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-10">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2.5 mb-3">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                <Calculator className="w-4 h-4 text-primary-foreground" />
              </div>
              <span className="text-base font-bold text-foreground">
                MathSolver
              </span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Interactive math problem solver with step-by-step explanations for
              students and professionals.
            </p>
          </div>

          {/* Topics */}
          <div>
            <h4 className="font-semibold text-foreground text-sm mb-3">
              Topics
            </h4>
            <ul className="space-y-2">
              {["Arithmetic", "Algebra", "Geometry", "Calculus"].map((t) => (
                <li key={t}>
                  <a
                    href="#topics"
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {t}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-semibold text-foreground text-sm mb-3">
              Resources
            </h4>
            <ul className="space-y-2">
              {["Documentation", "Examples", "Formula Sheet", "FAQ"].map(
                (t) => (
                  <li key={t}>
                    <span className="text-sm text-muted-foreground">{t}</span>
                  </li>
                ),
              )}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-semibold text-foreground text-sm mb-3">
              Support
            </h4>
            <ul className="space-y-2">
              {[
                "Help Center",
                "Contact Us",
                "Privacy Policy",
                "Terms of Service",
              ].map((t) => (
                <li key={t}>
                  <span className="text-sm text-muted-foreground">{t}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-6 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-sm text-muted-foreground">
            © {year}. Built with ❤️ using{" "}
            <a
              href={caffeineUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline font-medium"
            >
              caffeine.ai
            </a>
          </p>
          <div className="flex items-center gap-3">
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-foreground transition-colors"
              aria-label="GitHub"
            >
              <SiGithub className="w-4 h-4" />
            </a>
            <a
              href="https://x.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-foreground transition-colors"
              aria-label="X (Twitter)"
            >
              <SiX className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
