"use client";

import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

type Props = {
  value: boolean;
  onChange: (value: boolean) => void;
  label?: string;
};

export default function ToggleRadioGroup({
  value,
  onChange,
  label = "Do you already have a policy with us?",
}: Props) {
  return (
    <div className="flex items-center justify-between w-full">
      <Label className="text-sm font-medium text-gray-700 whitespace-nowrap">
        {label}
      </Label>

      <RadioGroup
        value={value ? "yes" : "no"}
        onValueChange={(val) => onChange(val === "yes")}
        className="flex gap-3 justify-end"
      >
        <label
          className={`
            flex items-center gap-2 cursor-pointer
            rounded-full px-3 py-2 border transition-all
            ${
              value
                ? "border-[#1AA45D] bg-[#E8F7EF]"
                : "border-gray-300 bg-[rgba(246,248,247,0.5)]"
            }
          `}
        >
          <RadioGroupItem value="yes" />
          <span className="text-sm">Yes</span>
        </label>

        <label
          className={`
            flex items-center gap-2 cursor-pointer
            rounded-full px-3 py-2 border transition-all
            ${
              !value
                ? "border-[#1AA45D] bg-[#E8F7EF]"
                : "border-gray-300 bg-[rgba(246,248,247,0.5)]"
            }
          `}
        >
          <RadioGroupItem value="no" />
          <span className="text-sm">No</span>
        </label>
      </RadioGroup>
    </div>
  );
}
