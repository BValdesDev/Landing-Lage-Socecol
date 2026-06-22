import Link from "next/link";
import { Mail, MapPin } from "lucide-react";
import { SocecolLogo } from "@/components/socecol-logo";
import { contacto, directiva, ROUTES } from "@/lib/content";

export function SiteFooter() {
  return (
    <footer id="contacto" className="bg-socecol-forest text-white">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
          <div className="space-y-4">
            <SocecolLogo
              className="max-h-14 brightness-0 invert"
              width={140}
              height={60}
            />
            <p className="text-sm leading-relaxed text-white/75">
              Sociedad científica sin fines de lucro dedicada al desarrollo de
              las ciencias ecológicas en Chile desde 1978.
            </p>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-widest text-socecol-gold">
              Enlaces
            </h3>
            <ul className="space-y-2 text-sm text-white/80">
              <li>
                <Link href={ROUTES.historia} className="transition-colors hover:text-white">
                  Historia
                </Link>
              </li>
              <li>
                <Link href={ROUTES.directiva} className="transition-colors hover:text-white">
                  Directiva {directiva.periodo}
                </Link>
              </li>
              <li>
                <Link href={ROUTES.nosotros} className="transition-colors hover:text-white">
                  Misión y Visión
                </Link>
              </li>
              <li>
                <Link href={ROUTES.documentos} className="transition-colors hover:text-white">
                  Documentos PDF
                </Link>
              </li>
              <li>
                <Link href={ROUTES.contacto} className="transition-colors hover:text-white">
                  Contacto
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-widest text-socecol-gold">
              Contacto
            </h3>
            <ul className="space-y-3 text-sm text-white/80">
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
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-white/10 pt-8 text-sm text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Sociedad de Ecología de Chile</p>
          <p>Desarrollo: Cyber Security For All SpA (C4A)</p>
        </div>
      </div>
    </footer>
  );
}
