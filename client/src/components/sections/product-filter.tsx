import { Button } from "@/components/ui/button";
import { useLanguage } from "@/hooks/use-language";

interface ProductFilterProps {
  activeFilter: string;
  onFilterChange: (filter: string) => void;
}

export default function ProductFilter({ activeFilter, onFilterChange }: ProductFilterProps) {
  const { t } = useLanguage();

  const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

  const FilterButton = ({ filter, label }: { filter: string; label: string }) => (
    <Button
      variant={activeFilter === filter ? "default" : "outline"}
      size="sm"
      onClick={() => onFilterChange(filter)}
      className="transition-all duration-200"
      data-testid={`filter-${filter}`}
    >
      {label}
    </Button>
  );

  return (
    <div className="mb-12">
      <h3 className="text-xl font-semibold mb-6 text-center">
        {t("products.filterByAlphabet")}
      </h3>
      <div className="flex flex-wrap justify-center gap-2">
        <FilterButton filter="all" label={t("products.all")} />
        {alphabet.map((letter) => (
          <FilterButton key={letter} filter={letter} label={letter} />
        ))}
      </div>
    </div>
  );
}
