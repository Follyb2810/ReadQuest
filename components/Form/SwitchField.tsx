"use client";

import {
  Field,
  FieldContent,
  FieldDescription,
  FieldGroup,
  FieldTitle,
} from "@/components/ui/field";
import { Switch } from "@/components/ui/switch";

type SwitchFieldProps = {
  label: string;
  description?: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  className?: string;
};

export default function SwitchField({
  label,
  description,
  checked,
  onChange,
  className,
}: SwitchFieldProps) {
  return (
    <FieldGroup className={`w-full max-w-sm ${className || ""}`}>
      <Field orientation="horizontal">
        <FieldContent>
          <FieldTitle>{label}</FieldTitle>
          {description && <FieldDescription>{description}</FieldDescription>}
        </FieldContent>

        <Switch
          checked={checked}
          onCheckedChange={onChange}
          className="
            data-[state=checked]:bg-[#1AA45D]
            data-[state=unchecked]:bg-gray-300
          "
        />
      </Field>
    </FieldGroup>
  );
}

/**
 * <SwitchField
  label="Existing Member"
  description="Toggle to enter policy number"
  checked={values.isExistingMember}
  onChange={(checked) => {
    setFieldValue("isExistingMember", checked);

    if (!checked) {
      setFieldValue("policyNumber", "");
    }
  }}
/>
 */
