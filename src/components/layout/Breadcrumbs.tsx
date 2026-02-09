import React from "react";
import { Link, useLocation } from "react-router-dom";

export function Breadcrumbs() {
  const location = useLocation();
  const segments = location.pathname.split("/").filter(Boolean);

  const crumbs = segments.map((segment, index) => {
    const path = `/${segments.slice(0, index + 1).join("/")}`;
    const label = segment.replace(/-/g, " ");
    return { path, label };
  });

  return (
    <nav className="text-xs text-slate-500">
      <ol className="flex flex-wrap items-center gap-2">
        <li>
          <Link className="hover:text-brand-600" to="/dashboard">
            Dashboard
          </Link>
        </li>
        {crumbs.map((crumb, index) => (
          <li key={crumb.path} className="flex items-center gap-2">
            <span>/</span>
            {index === crumbs.length - 1 ? (
              <span className="text-slate-700 capitalize">{crumb.label}</span>
            ) : (
              <Link className="hover:text-brand-600 capitalize" to={crumb.path}>
                {crumb.label}
              </Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
