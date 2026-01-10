"use client"

import * as React from "react"
import {
  Combobox,
  ComboboxInput,
  ComboboxContent,
  ComboboxList,
  ComboboxItem,
  ComboboxEmpty,
} from "@nqlib/nqui"

const frameworks = [
  { value: "react", label: "React" },
  { value: "vue", label: "Vue" },
  { value: "angular", label: "Angular" },
  { value: "svelte", label: "Svelte" },
  { value: "nextjs", label: "Next.js" },
  { value: "remix", label: "Remix" },
  { value: "astro", label: "Astro" },
]

export function ComboboxExamples() {
  const [value, setValue] = React.useState<string>("")

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <h3 className="text-sm font-medium">Basic Combobox</h3>
        <Combobox value={value} onValueChange={setValue}>
          <ComboboxInput
            placeholder="Search framework..."
            showTrigger
            showClear={!!value}
          />
          <ComboboxContent>
            <ComboboxList>
              <ComboboxEmpty>No framework found.</ComboboxEmpty>
              {frameworks.map((framework) => (
                <ComboboxItem key={framework.value} value={framework.value}>
                  {framework.label}
                </ComboboxItem>
              ))}
            </ComboboxList>
          </ComboboxContent>
        </Combobox>
      </div>

      <div className="space-y-2">
        <h3 className="text-sm font-medium">Combobox with Default Value</h3>
        <Combobox defaultValue="react">
          <ComboboxInput
            placeholder="Search framework..."
            showTrigger
            showClear
          />
          <ComboboxContent>
            <ComboboxList>
              <ComboboxEmpty>No framework found.</ComboboxEmpty>
              {frameworks.map((framework) => (
                <ComboboxItem key={framework.value} value={framework.value}>
                  {framework.label}
                </ComboboxItem>
              ))}
            </ComboboxList>
          </ComboboxContent>
        </Combobox>
      </div>
    </div>
  )
}
