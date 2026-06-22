"use client";

import { useMemo, useState } from "react";
import { FileText, Search } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import type { PdfDocument, PdfDocumentType } from "@/lib/validations";

type FilterOption = "todos" | PdfDocumentType;

const FILTER_OPTIONS: { value: FilterOption; label: string }[] = [
  { value: "todos", label: "Todos" },
  { value: "actas", label: "Actas" },
  { value: "congresos", label: "Congresos" },
  { value: "estatutos", label: "Estatutos" },
];

const CATEGORY_LABELS: Record<PdfDocumentType, string> = {
  actas: "Actas",
  congresos: "Congresos",
  estatutos: "Estatutos",
  otros: "Otros",
};

interface PdfExplorerProps {
  documents: PdfDocument[];
}

export function PdfExplorer({ documents }: PdfExplorerProps) {
  const [query, setQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState<FilterOption>("todos");

  const filteredDocuments = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return documents.filter((doc) => {
      const matchesFilter =
        activeFilter === "todos" || doc.category === activeFilter;

      const matchesQuery =
        normalizedQuery.length === 0 ||
        doc.title.toLowerCase().includes(normalizedQuery) ||
        doc.filename.toLowerCase().includes(normalizedQuery);

      return matchesFilter && matchesQuery;
    });
  }, [documents, query, activeFilter]);

  const counts = useMemo(() => {
    return documents.reduce(
      (acc, doc) => {
        acc[doc.category] += 1;
        return acc;
      },
      { actas: 0, congresos: 0, estatutos: 0, otros: 0 } as Record<
        PdfDocumentType,
        number
      >,
    );
  }, [documents]);

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div className="relative w-full lg:max-w-md">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-socecol-moss" />
          <Input
            type="search"
            placeholder="Buscar documentos por título o nombre..."
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            className="pl-10"
            aria-label="Buscar documentos PDF"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {FILTER_OPTIONS.map((option) => (
            <Button
              key={option.value}
              type="button"
              variant={activeFilter === option.value ? "default" : "outline"}
              size="sm"
              onClick={() => setActiveFilter(option.value)}
            >
              {option.label}
              {option.value !== "todos" && (
                <span className="ml-1 opacity-70">({counts[option.value]})</span>
              )}
            </Button>
          ))}
        </div>
      </div>

      <p className="text-sm text-socecol-moss">
        {filteredDocuments.length} de {documents.length} documentos
        {query ? ` para “${query}”` : ""}
      </p>

      {filteredDocuments.length === 0 ? (
        <Card className="border-dashed bg-socecol-cream/50">
          <CardContent className="flex flex-col items-center justify-center gap-3 py-16 text-center">
            <FileText className="h-10 w-10 text-socecol-sage" />
            <p className="text-socecol-forest font-medium">
              No se encontraron documentos
            </p>
            <p className="max-w-md text-sm text-socecol-moss">
              Prueba con otro término de búsqueda o cambia el filtro de
              categoría.
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {filteredDocuments.map((doc) => (
            <Card
              key={doc.id}
              className="group flex flex-col transition-all hover:-translate-y-0.5 hover:shadow-card"
            >
              <CardHeader className="pb-3">
                <div className="mb-3 flex items-start justify-between gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-socecol-sand text-socecol-forest">
                    <FileText className="h-5 w-5" />
                  </div>
                  <Badge
                    variant={doc.category}
                    className={cn(
                      doc.category === "otros" && "hidden sm:inline-flex",
                    )}
                  >
                    {CATEGORY_LABELS[doc.category]}
                  </Badge>
                </div>
                <CardTitle className="line-clamp-2 text-base leading-snug text-socecol-forest">
                  {doc.title}
                </CardTitle>
                <CardDescription className="line-clamp-1 font-mono text-xs">
                  {doc.filename}
                </CardDescription>
              </CardHeader>
              <CardContent className="mt-auto pt-0">
                <Button asChild className="w-full" size="sm">
                  <a
                    href={doc.downloadUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Ver PDF
                  </a>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
