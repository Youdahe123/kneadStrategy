import { useFormContext } from "react-hook-form";
import { KycFormData } from "@/types/kyc";

export function ReviewSection() {
  const form = useFormContext<KycFormData>();

  return (
    <div className="space-y-4">
      <div>
        <h4 className="font-medium">Contact Information</h4>
        <pre className="mt-2 p-4 bg-muted rounded">
          {JSON.stringify(form.getValues("contact"), null, 2)}
        </pre>
      </div>
      <div>
        <h4 className="font-medium">Identity Information</h4>
        <pre className="mt-2 p-4 bg-muted rounded">
          {JSON.stringify(form.getValues("identity"), null, 2)}
        </pre>
      </div>
      <div>
        <h4 className="font-medium">Disclosures</h4>
        <pre className="mt-2 p-4 bg-muted rounded">
          {JSON.stringify(form.getValues("disclosures"), null, 2)}
        </pre>
      </div>
      <div>
        <h4 className="font-medium">Suitability</h4>
        <pre className="mt-2 p-4 bg-muted rounded">
          {JSON.stringify(form.getValues("suitability"), null, 2)}
        </pre>
      </div>
      <div>
        <h4 className="font-medium">Trading Profile</h4>
        <pre className="mt-2 p-4 bg-muted rounded">
          {JSON.stringify(form.getValues("trading_profile"), null, 2)}
        </pre>
      </div>
    </div>
  );
}
