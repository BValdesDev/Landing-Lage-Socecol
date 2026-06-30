import Link from "next/link";
import { Mail, MapPin } from "lucide-react";
import { SocecolLogo } from "@/components/socecol-logo";
import { SocialLinks } from "@/components/social-links";
import { contacto, directiva, ROUTES } from "@/lib/content";

export function SiteFooter() {
  return (
    <footer id="contacto" className="scroll-mt-24 bg-socecol-forest text-white">
      <div className="mx-auto max-w-6xl px-6 py-20">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
          <div className="space-y-4">
            <SocecolLogo
              className="max-h-14 brightness-0 invert"
              width={140}
              height={60}
            />
            <p className="text-sm leading-relaxed text-slate-100">
              Sociedad científica sin fines de lucro dedicada al desarrollo de
              las ciencias ecológicas en Chile desde 1978.
            </p>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-widest text-socecol-gold">
              Enlaces
            </h3>
            <ul className="space-y-2 text-sm text-slate-100">
              <li>
                <Link
                  href={ROUTES.historia}
                  className="transition-colors hover:text-white"
                >
                  Historia
                </Link>
              </li>
              <li>
                <Link
                  href={ROUTES.directiva}
                  className="transition-colors hover:text-white"
                >
                  Directiva {directiva.periodo}
                </Link>
              </li>
              <li>
                <Link
                  href={ROUTES.nosotros}
                  className="transition-colors hover:text-white"
                >
                  Misión y Visión
                </Link>
              </li>
              <li>
                <Link
                  href={ROUTES.documentos}
                  className="transition-colors hover:text-white"
                >
                  Documentos PDF
                </Link>
              </li>
              <li>
                <Link
                  href={ROUTES.contacto}
                  className="transition-colors hover:text-white"
                >
                  Contacto
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-widest text-socecol-gold">
              Contacto y redes
            </h3>
            <ul className="space-y-4 text-sm text-slate-100">
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-socecol-gold" />
                <a
                  href={`mailto:${contacto.email}`}
                  className="transition-colors hover:text-white"
                >
                  {contacto.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-socecol-gold" />
                <span>Chile</span>
              </li>
              <li>
                <p className="mb-2 text-xs uppercase tracking-wider text-slate-200">
                  Síguenos
                </p>
                <SocialLinks variant="footer" />
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-white/15 pt-8 text-sm text-slate-200 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Sociedad de Ecología de Chile</p>
          <p>
            Desarrollado por{" "}
            <a
              href="https://c4a.cl"
              target="_blank"
              rel="noopener noreferrer"
              className="text-socecol-gold hover:underline"
            >
              c4a.cl
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
