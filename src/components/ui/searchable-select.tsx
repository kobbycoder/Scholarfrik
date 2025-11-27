"use client";

import { useState, Fragment } from "react";
import {
  Combobox,
  ComboboxButton,
  ComboboxInput,
  ComboboxOption,
  ComboboxOptions,
  Transition,
} from "@headlessui/react";
import { Check, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

export interface SelectOption {
  value: string;
  label: string;
  subLabel?: string;
}

interface SearchableSelectProps {
  readonly options: SelectOption[];
  readonly value: string;
  readonly onChange: (value: string) => void;
  readonly placeholder?: string;
  readonly disabled?: boolean;
  readonly icon?: React.ReactNode;
  readonly className?: string;
  readonly name?: string;
  readonly required?: boolean;
}

export function SearchableSelect({
  options,
  value,
  onChange,
  placeholder = "Select an option...",
  disabled = false,
  icon,
  className,
  name,
  required = false,
}: Readonly<SearchableSelectProps>) {
  const [query, setQuery] = useState("");

  const filteredOptions =
    query === ""
      ? options
      : options.filter((option) => {
          const searchString =
            `${option.label} ${option.subLabel || ""}`.toLowerCase();
          return searchString.includes(query.toLowerCase());
        });

  const handleChange = (value: string | null) => {
    if (value) {
      onChange(value);
    }
  };

  return (
    <Combobox
      value={value}
      onChange={handleChange}
      disabled={disabled}
      name={name}
    >
      <div className="relative">
        <div className="relative">
          {icon && (
            <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none">
              {icon}
            </div>
          )}
          <ComboboxInput
            className={cn(
              "w-full py-2.5 sm:py-3 pr-10 border border-gray-300 dark:border-gray-600 rounded-lg",
              "text-sm sm:text-base",
              "focus:ring-2 focus:ring-scholarfrik-accent focus:border-transparent",
              "bg-white dark:bg-gray-700 text-gray-900 dark:text-white",
              "disabled:opacity-50 disabled:cursor-not-allowed",
              "placeholder:text-gray-400 dark:placeholder:text-gray-500",
              icon ? "pl-10" : "pl-4",
              className
            )}
            displayValue={(value: string) => {
              const option = options.find((opt) => opt.value === value);
              return option ? option.label : "";
            }}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={placeholder}
            required={required}
          />
          <ComboboxButton className="absolute inset-y-0 right-0 flex items-center pr-3">
            <ChevronDown className="h-4 w-4 text-gray-400" aria-hidden="true" />
          </ComboboxButton>
        </div>

        <Transition
          as={Fragment}
          leave="transition ease-in duration-100"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
          afterLeave={() => setQuery("")}
        >
          <ComboboxOptions className="absolute z-10 mt-1 max-h-60 w-full overflow-auto rounded-lg bg-white dark:bg-gray-700 py-1 shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none">
            {filteredOptions.length === 0 && query !== "" ? (
              <div className="relative cursor-default select-none py-2 px-4 text-xs sm:text-sm text-gray-500 dark:text-gray-400">
                No results found.
              </div>
            ) : (
              filteredOptions.map((option) => (
                <ComboboxOption
                  key={option.value}
                  value={option.value}
                  className={({ focus, selected }) =>
                    cn(
                      "relative cursor-pointer select-none py-2 pl-10 pr-4 text-sm sm:text-base",
                      focus
                        ? "bg-scholarfrik-accent/10 text-scholarfrik-accent dark:bg-scholarfrik-accent/20"
                        : "text-gray-900 dark:text-white",
                      selected &&
                        "bg-scholarfrik-accent/5 dark:bg-scholarfrik-accent/10"
                    )
                  }
                >
                  {({ selected }) => (
                    <>
                      <span
                        className={cn(
                          "block truncate text-sm sm:text-base",
                          selected ? "font-medium" : "font-normal"
                        )}
                      >
                        {option.label}
                        {option.subLabel && (
                          <span className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 ml-2">
                            {option.subLabel}
                          </span>
                        )}
                      </span>
                      {selected && (
                        <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-scholarfrik-accent">
                          <Check className="h-4 w-4" aria-hidden="true" />
                        </span>
                      )}
                    </>
                  )}
                </ComboboxOption>
              ))
            )}
          </ComboboxOptions>
        </Transition>
      </div>
    </Combobox>
  );
}
