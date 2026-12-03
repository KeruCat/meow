import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

function SectionHeader({ eyebrow, title, linkText, href }) {
  return (
    <div className="flex items-end justify-between gap-4">
      <div>
        <p className="text-xs font-medium uppercase text-ink-muted">
          {eyebrow}
        </p>
        <h2 className="mt-2 font-bold uppercase tracking-tight text-4xl tracking-tight text-ink">
          {title}
        </h2>
      </div>

      <Link
        to={href}
        className="hidden items-center gap-1.5 text-sm font-medium text-ink-muted transition-colors hover:text-ink sm:flex"
      >
        {linkText}
        <ArrowRight className="h-3.5 w-3.5"/>  
      </Link>
    </div>
  );
}

export default SectionHeader;