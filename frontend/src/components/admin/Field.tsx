import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export function Field({
  name,
  label,
  defaultValue,
  rows,
  required,
  type = "text",
  hint,
}: {
  name: string;
  label: string;
  defaultValue?: string;
  rows?: number;
  required?: boolean;
  type?: string;
  hint?: string;
}) {
  return (
    <div className="flex flex-col gap-2">
      <Label htmlFor={name}>{label}</Label>
      {rows ? (
        <Textarea id={name} name={name} rows={rows} defaultValue={defaultValue} required={required} />
      ) : (
        <Input id={name} name={name} type={type} defaultValue={defaultValue} required={required} />
      )}
      {hint ? <p className="text-sm text-muted-foreground">{hint}</p> : null}
    </div>
  );
}
