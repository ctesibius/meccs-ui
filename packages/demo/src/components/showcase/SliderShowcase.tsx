"use client"

import { useState } from "react"
import { Slider, Label, Input, Button, cn, Card, Dialog, DialogContent, DialogHeader, DialogTitle, ScrollArea } from "@ctesibius/meccs-ui"
import { useSliderWithInput } from "@ctesibius/meccs-ui"
import { MinusIcon, PlusIcon, VolumeX, RefreshCw, RotateCcw, Code, Copy } from "lucide-react"
import { toast } from "sonner"

export function SliderShowcase() {
  // Code modal state
  const [codeModalOpen, setCodeModalOpen] = useState(false);
  const [currentCodeModal, setCurrentCodeModal] = useState<{ title: string; code: string } | null>(null);

  // State for various interactive sliders
  const [ratingValue, setRatingValue] = useState([3])
  const [ratingValue2, setRatingValue2] = useState([3])
  const [creditsValue, setCreditsValue] = useState([100])
  const [priceValue, setPriceValue] = useState([5, 1240])
  const [objectPosition, setObjectPosition] = useState({
    x: -2,
    y: 4,
    z: 2,
  })
  const [volumeValue, setVolumeValue] = useState([25])

  // Hook instances for input-synced sliders
  const sliderWithInput = useSliderWithInput({
    minValue: 0,
    maxValue: 100,
    initialValue: [25],
  })

  const temperatureSlider = useSliderWithInput({
    minValue: 0,
    maxValue: 100,
    initialValue: [25],
  })

  const dualRangeWithInput = useSliderWithInput({
    minValue: 0,
    maxValue: 200,
    initialValue: [50, 150],
  })

  const verticalSliderWithInput = useSliderWithInput({
    minValue: 0,
    maxValue: 100,
    initialValue: [25],
  })

  // Rating labels
  const ratingLabels = ["Awful", "Poor", "Okay", "Good", "Amazing"]
  const ratingEmojis = ["😡", "🙁", "😐", "🙂", "😍"]

  // Temperature formatter
  const formatTemperature = (val: number) => `1:${val.toString().padStart(2, "0")}`

  // Price formatter
  const formatPrice = (price: number, maxPrice: number) => {
    return price === maxPrice ? `$${price.toLocaleString()}+` : `$${price.toLocaleString()}`
  }

  // Credit/mo handlers
  const decreaseCredits = () =>
    setCreditsValue((prev) => [Math.max(0, prev[0] - 5)])
  const increaseCredits = () =>
    setCreditsValue((prev) => [Math.min(200, prev[0] + 5)])

  // Object position reset
  const resetObjectPosition = () => {
    setObjectPosition({ x: -2, y: 4, z: 2 })
  }

  const openCodeModal = (title: string, code: string) => {
    setCurrentCodeModal({ title, code });
    setCodeModalOpen(true);
  };

  return (
    <div className="space-y-8">
      {/* Basic Variants */}
      <div>
        <h3 className="text-lg font-semibold mb-4">Basic Variants</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Card className="p-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label>Simple slider</Label>
                <Button size="sm" variant="ghost" onClick={() => openCodeModal("Simple Slider", '<Slider defaultValue={[50]} />')}>
                  <Code className="h-4 w-4" />
                </Button>
              </div>
              <Slider defaultValue={[50]} />
            </div>
          </Card>

          <Card className="p-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label>Disabled slider</Label>
                <Button size="sm" variant="ghost" onClick={() => openCodeModal("Disabled Slider", '<Slider defaultValue={[25]} disabled />')}>
                  <Code className="h-4 w-4" />
                </Button>
              </div>
              <Slider defaultValue={[25]} disabled />
            </div>
          </Card>

          <Card className="p-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label>Slider with square thumb</Label>
                <Button size="sm" variant="ghost" onClick={() => openCodeModal("Square Thumb", '<Slider defaultValue={[25]} max={100} step={10} thumbClassName="rounded" />')}>
                  <Code className="h-4 w-4" />
                </Button>
              </div>
              <Slider
                defaultValue={[25]}
                max={100}
                step={10}
                thumbClassName="rounded"
              />
            </div>
          </Card>

          <Card className="p-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label>Slider with solid thumb</Label>
                <Button size="sm" variant="ghost" onClick={() => openCodeModal("Solid Thumb", '<Slider defaultValue={[25]} thumbClassName="bg-primary" />')}>
                  <Code className="h-4 w-4" />
                </Button>
              </div>
              <Slider
                defaultValue={[25]}
                thumbClassName="bg-primary"
              />
            </div>
          </Card>

          <Card className="p-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label>Slider with tiny thumb</Label>
                <Button size="sm" variant="ghost" onClick={() => openCodeModal("Tiny Thumb", '<Slider defaultValue={[25]} thumbClassName="h-3 w-3" />')}>
                  <Code className="h-4 w-4" />
                </Button>
              </div>
              <Slider
                defaultValue={[25]}
                thumbClassName="h-3 w-3"
              />
            </div>
          </Card>

          <Card className="p-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label>Slider with reference labels</Label>
                <Button size="sm" variant="ghost" onClick={() => openCodeModal("Reference Labels", '<Slider defaultValue={[50]} max={100} step={10} />')}>
                  <Code className="h-4 w-4" />
                </Button>
              </div>
              <div className="flex flex-col gap-2">
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>5 GB</span>
                  <span>20 GB</span>
                  <span>35 GB</span>
                </div>
                <Slider defaultValue={[50]} max={100} step={10} />
              </div>
            </div>
          </Card>
        </div>
      </div>

      {/* Advanced Single Value */}
      <div>
        <h3 className="text-lg font-semibold mb-4">Advanced Single Value</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className="p-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label>Slider with ticks</Label>
                <Button size="sm" variant="ghost" onClick={() => openCodeModal("Slider with Ticks", '<Slider defaultValue={[9]} max={12} step={2} />')}>
                  <Code className="h-4 w-4" />
                </Button>
              </div>
              <div>
                <Slider defaultValue={[9]} max={12} step={2} />
                <div className="mt-3 flex w-full items-center justify-between gap-1 px-2.5 text-xs font-medium text-muted-foreground">
                  {[...Array(13)].map((_, i) => (
                    <div key={i} className="flex w-0 flex-col items-center justify-center gap-2" style={{ flex: '1 1 0' }}>
                      <div
                        className={cn(
                          "h-1 w-px bg-muted-foreground/70",
                          i % 2 !== 0 && "h-0.5"
                        )}
                      />
                      <span className={cn(i % 2 !== 0 && "opacity-0")}>
                        {i}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Card>

          <Card className="p-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label>Slider with output</Label>
                <Button size="sm" variant="ghost" onClick={() => openCodeModal("Slider with Output", '<Slider defaultValue={[25]} max={100} />')}>
                  <Code className="h-4 w-4" />
                </Button>
              </div>
              <div className="flex items-center gap-4">
                <Slider
                  className="flex-1"
                  defaultValue={[25]}
                  max={100}
                />
                <span className="text-sm font-medium w-8">{25}</span>
              </div>
            </div>
          </Card>

          <Card className="p-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label>Slider with labels</Label>
                <Button size="sm" variant="ghost" onClick={() => openCodeModal("Slider with Labels", '<Slider defaultValue={[50]} step={10} />')}>
                  <Code className="h-4 w-4" />
                </Button>
              </div>
              <div>
                <div className="flex justify-between text-xs text-muted-foreground mb-3">
                  <span>Low</span>
                  <span>High</span>
                </div>
                <Slider defaultValue={[50]} step={10} />
              </div>
            </div>
          </Card>

          <Card className="p-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label>Slider with labels and tooltip</Label>
                <Button size="sm" variant="ghost" onClick={() => openCodeModal("Labels and Tooltip", '<Slider defaultValue={[50]} step={10} showTooltip />')}>
                  <Code className="h-4 w-4" />
                </Button>
              </div>
              <div>
                <div className="flex justify-between text-xs text-muted-foreground mb-3">
                  <span>Low</span>
                  <span>High</span>
                </div>
                <Slider
                  defaultValue={[50]}
                  step={10}
                  showTooltip
                />
              </div>
            </div>
          </Card>
        </div>
      </div>

      {/* Dual Range Sliders */}
      <div>
        <h3 className="text-lg font-semibold mb-4">Dual Range Sliders</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Card className="p-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label>Dual range slider</Label>
                <Button size="sm" variant="ghost" onClick={() => openCodeModal("Dual Range", '<Slider defaultValue={[25, 75]} />')}>
                  <Code className="h-4 w-4" />
                </Button>
              </div>
              <Slider defaultValue={[25, 75]} />
            </div>
          </Card>

          <Card className="p-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label>Dual range slider with output</Label>
                <Button size="sm" variant="ghost" onClick={() => openCodeModal("Dual Range with Output", '<Slider defaultValue={[13, 75]} />')}>
                  <Code className="h-4 w-4" />
                </Button>
              </div>
              <div className="flex items-center gap-4">
                <Slider
                  className="flex-1"
                  defaultValue={[13, 75]}
                />
                <span className="text-sm font-medium whitespace-nowrap">{13} - {75}</span>
              </div>
            </div>
          </Card>

          <Card className="p-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label>Dual range slider with input</Label>
                <Button size="sm" variant="ghost" onClick={() => openCodeModal("Dual Range with Input", '// Uses useSliderWithInput hook\n<Slider value={sliderValue} onValueChange={handleSliderChange} />')}>
                  <Code className="h-4 w-4" />
                </Button>
              </div>
              <div className="flex items-center gap-4">
                <Input
                  className="h-8 w-12 px-2 py-1"
                  type="text"
                  inputMode="decimal"
                  value={dualRangeWithInput.inputValues[0]}
                  onChange={(e) => dualRangeWithInput.handleInputChange(e, 0)}
                  onBlur={() => dualRangeWithInput.validateAndUpdateValue(dualRangeWithInput.inputValues[0], 0)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      dualRangeWithInput.validateAndUpdateValue(dualRangeWithInput.inputValues[0], 0)
                    }
                  }}
                />
                <Slider
                  className="flex-1"
                  value={dualRangeWithInput.sliderValue}
                  onValueChange={dualRangeWithInput.handleSliderChange}
                  min={0}
                  max={200}
                />
                <Input
                  className="h-8 w-12 px-2 py-1"
                  type="text"
                  inputMode="decimal"
                  value={dualRangeWithInput.inputValues[1]}
                  onChange={(e) => dualRangeWithInput.handleInputChange(e, 1)}
                  onBlur={() => dualRangeWithInput.validateAndUpdateValue(dualRangeWithInput.inputValues[1], 1)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      dualRangeWithInput.validateAndUpdateValue(dualRangeWithInput.inputValues[1], 1)
                    }
                  }}
                />
              </div>
            </div>
          </Card>
        </div>
      </div>

      {/* Interactive Controls */}
      <div>
        <h3 className="text-lg font-semibold mb-4">Interactive Controls</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Card className="p-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label>Volume</Label>
                <Button size="sm" variant="ghost" onClick={() => openCodeModal("Volume Slider", '<Slider value={volumeValue} onValueChange={setVolumeValue} max={100} thumbClassName="bg-primary" />')}>
                  <Code className="h-4 w-4" />
                </Button>
              </div>
              <div className="flex items-center gap-4">
                <VolumeX className="h-5 w-5 text-muted-foreground" />
                <Slider
                  className="flex-1"
                  value={volumeValue}
                  onValueChange={setVolumeValue}
                  max={100}
                  thumbClassName="bg-primary"
                />
                <span className="text-sm font-medium w-8">{volumeValue[0]}</span>
              </div>
            </div>
          </Card>

          <Card className="p-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label>Slider with input</Label>
                <Button size="sm" variant="ghost" onClick={() => openCodeModal("Slider with Input", '// Uses useSliderWithInput hook\n<Slider value={sliderValue} onValueChange={handleSliderChange} />')}>
                  <Code className="h-4 w-4" />
                </Button>
              </div>
              <div className="flex items-center gap-4">
                <Slider
                  className="flex-1"
                  value={sliderWithInput.sliderValue}
                  onValueChange={sliderWithInput.handleSliderChange}
                />
                <Input
                  className="h-8 w-12 px-2 py-1"
                  type="text"
                  inputMode="decimal"
                  value={sliderWithInput.inputValues[0]}
                  onChange={(e) => sliderWithInput.handleInputChange(e, 0)}
                  onBlur={() => sliderWithInput.validateAndUpdateValue(sliderWithInput.inputValues[0], 0)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      sliderWithInput.validateAndUpdateValue(sliderWithInput.inputValues[0], 0)
                    }
                  }}
                />
              </div>
            </div>
          </Card>

          <Card className="p-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label>Temperature</Label>
                <Button size="sm" variant="ghost" onClick={() => openCodeModal("Temperature Slider", '// Uses useSliderWithInput hook\n<Slider value={sliderValue} onValueChange={handleSliderChange} max={100} />')}>
                  <Code className="h-4 w-4" />
                </Button>
              </div>
              <div className="flex items-center gap-2">
                <RefreshCw className="h-4 w-4 text-muted-foreground" />
                <Slider
                  className="flex-1"
                  value={temperatureSlider.sliderValue}
                  onValueChange={temperatureSlider.handleSliderChange}
                  max={100}
                />
                <span className="text-sm font-medium">{formatTemperature(temperatureSlider.sliderValue[0])}</span>
              </div>
            </div>
          </Card>
        </div>
      </div>

      {/* Rating & Feedback */}
      <div>
        <h3 className="text-lg font-semibold mb-4">Rating & Feedback</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className="p-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center justify-between w-full pr-4">
                  <Label className="leading-6">Rate your experience</Label>
                  <span className="text-sm font-medium">{ratingLabels[ratingValue[0] - 1]}</span>
                </div>
                <Button size="sm" variant="ghost" onClick={() => openCodeModal("Rating Slider", '<Slider value={ratingValue} onValueChange={setRatingValue} min={1} max={5} />')}>
                  <Code className="h-4 w-4" />
                </Button>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-2xl">😡</span>
                <Slider
                  className="flex-1"
                  value={ratingValue}
                  onValueChange={setRatingValue}
                  min={1}
                  max={5}
                />
                <span className="text-2xl">😍</span>
              </div>
            </div>
          </Card>

          <Card className="p-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label>Rate your experience</Label>
                <Button size="sm" variant="ghost" onClick={() => openCodeModal("Rating with Tooltip", '<Slider value={ratingValue2} onValueChange={setRatingValue2} min={1} max={5} showTooltip tooltipContent={(value) => labels[value - 1]} />')}>
                  <Code className="h-4 w-4" />
                </Button>
              </div>
              <div className="flex items-center gap-2">
                <Slider
                  className="flex-1"
                  value={ratingValue2}
                  onValueChange={setRatingValue2}
                  min={1}
                  max={5}
                  showTooltip
                  tooltipContent={(value) => ratingLabels[value - 1]}
                />
                <span className="text-2xl">{ratingEmojis[ratingValue2[0] - 1]}</span>
              </div>
            </div>
          </Card>
        </div>
      </div>

      {/* Advanced Controls */}
      <div>
        <h3 className="text-lg font-semibold mb-4">Advanced Controls</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className="p-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label className="tabular-nums">{creditsValue[0]} credits/mo</Label>
                <Button size="sm" variant="ghost" onClick={() => openCodeModal("Credits Slider", '// With +/- buttons\n<Button onClick={decreaseCredits}>-</Button>\n<Slider value={creditsValue} onValueChange={setCreditsValue} min={0} max={200} step={5} />\n<Button onClick={increaseCredits}>+</Button>')}>
                  <Code className="h-4 w-4" />
                </Button>
              </div>
              <div className="flex items-center gap-4">
                <Button
                  variant="outline"
                  size="icon"
                  className="h-8 w-8"
                  aria-label="Decrease"
                  onClick={decreaseCredits}
                  disabled={creditsValue[0] === 0}
                >
                  <MinusIcon size={16} />
                </Button>
                <Slider
                  className="flex-1"
                  value={creditsValue}
                  onValueChange={setCreditsValue}
                  min={0}
                  max={200}
                  step={5}
                />
                <Button
                  variant="outline"
                  size="icon"
                  className="h-8 w-8"
                  aria-label="Increase"
                  onClick={increaseCredits}
                  disabled={creditsValue[0] === 200}
                >
                  <PlusIcon size={16} />
                </Button>
              </div>
            </div>
          </Card>

          <Card className="p-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label>Slider with multiple thumbs</Label>
                <Button size="sm" variant="ghost" onClick={() => openCodeModal("Multiple Thumbs", '<Slider defaultValue={[25, 50, 75]} />')}>
                  <Code className="h-4 w-4" />
                </Button>
              </div>
              <Slider defaultValue={[25, 50, 75]} />
            </div>
          </Card>
        </div>
      </div>

      {/* Vertical Orientation */}
      <div>
        <h3 className="text-lg font-semibold mb-4">Vertical Orientation</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="p-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label>Vertical slider</Label>
                <Button size="sm" variant="ghost" onClick={() => openCodeModal("Vertical Slider", '<Slider orientation="vertical" defaultValue={[5]} max={10} />')}>
                  <Code className="h-4 w-4" />
                </Button>
              </div>
              <div className="flex h-40 justify-center">
                <Slider
                  orientation="vertical"
                  defaultValue={[5]}
                  max={10}
                />
              </div>
            </div>
          </Card>

          <Card className="p-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label>Vertical slider with input</Label>
                <Button size="sm" variant="ghost" onClick={() => openCodeModal("Vertical with Input", '// Uses useSliderWithInput hook\n<Slider orientation="vertical" value={sliderValue} onValueChange={handleSliderChange} />')}>
                  <Code className="h-4 w-4" />
                </Button>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex h-40 justify-center">
                  <Slider
                    orientation="vertical"
                    value={verticalSliderWithInput.sliderValue}
                    onValueChange={verticalSliderWithInput.handleSliderChange}
                  />
                </div>
                <Input
                  className="h-8 w-12 px-2 py-1"
                  type="text"
                  inputMode="decimal"
                  value={verticalSliderWithInput.inputValues[0]}
                  onChange={(e) => verticalSliderWithInput.handleInputChange(e, 0)}
                  onBlur={() => verticalSliderWithInput.validateAndUpdateValue(verticalSliderWithInput.inputValues[0], 0)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      verticalSliderWithInput.validateAndUpdateValue(verticalSliderWithInput.inputValues[0], 0)
                    }
                  }}
                />
              </div>
            </div>
          </Card>

          <Card className="p-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label>Vertical dual range slider and tooltip</Label>
                <Button size="sm" variant="ghost" onClick={() => openCodeModal("Vertical Dual Range", '<Slider orientation="vertical" defaultValue={[30, 70]} showTooltip />')}>
                  <Code className="h-4 w-4" />
                </Button>
              </div>
              <div className="flex h-40 justify-center">
                <Slider
                  orientation="vertical"
                  defaultValue={[30, 70]}
                  showTooltip
                />
              </div>
            </div>
          </Card>
        </div>
      </div>

      {/* Specialized Use Cases */}
      <div>
        <h3 className="text-lg font-semibold mb-4">Specialized Use Cases</h3>
        <div className="grid grid-cols-1 gap-6">
          <Card className="p-4">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <Label>Object position</Label>
                <Button size="sm" variant="ghost" onClick={() => openCodeModal("Object Position", '// Three sliders for X, Y, Z\n<Slider value={[x]} onValueChange={(v) => setX(v[0])} min={-5} max={5} />\n<Slider value={[y]} onValueChange={(v) => setY(v[0])} min={-5} max={5} />\n<Slider value={[z]} onValueChange={(v) => setZ(v[0])} min={-5} max={5} />')}>
                  <Code className="h-4 w-4" />
                </Button>
              </div>
              <div className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>X</span>
                    <span>{objectPosition.x}</span>
                  </div>
                  <Slider
                    value={[objectPosition.x]}
                    onValueChange={(v) => setObjectPosition({ ...objectPosition, x: v[0] })}
                    min={-5}
                    max={5}
                  />
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Y</span>
                    <span>{objectPosition.y}</span>
                  </div>
                  <Slider
                    value={[objectPosition.y]}
                    onValueChange={(v) => setObjectPosition({ ...objectPosition, y: v[0] })}
                    min={-5}
                    max={5}
                  />
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Z</span>
                    <span>{objectPosition.z}</span>
                  </div>
                  <Slider
                    value={[objectPosition.z]}
                    onValueChange={(v) => setObjectPosition({ ...objectPosition, z: v[0] })}
                    min={-5}
                    max={5}
                  />
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={resetObjectPosition}
                  className="w-full"
                >
                  <RotateCcw className="h-4 w-4 mr-2" />
                  Reset
                </Button>
              </div>
            </div>
          </Card>

          <Card className="p-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label className="tabular-nums">
                  From {formatPrice(priceValue[0], 1240)} to {formatPrice(priceValue[1], 1240)}
                </Label>
                <Button size="sm" variant="ghost" onClick={() => openCodeModal("Price Slider", '<Slider value={priceValue} onValueChange={setPriceValue} min={5} max={1240} />')}>
                  <Code className="h-4 w-4" />
                </Button>
              </div>
              <div className="flex items-center gap-4">
                <Slider
                  className="flex-1"
                  value={priceValue}
                  onValueChange={setPriceValue}
                  min={5}
                  max={1240}
                />
                <Button variant="outline">Go</Button>
              </div>
            </div>
          </Card>
        </div>
      </div>

      {/* Code Dialog */}
      <Dialog open={codeModalOpen} onOpenChange={setCodeModalOpen}>
        <DialogContent className="max-w-3xl max-h-[80vh] overflow-auto">
          {currentCodeModal && (
            <>
              <DialogHeader>
                <DialogTitle>{currentCodeModal.title}</DialogTitle>
              </DialogHeader>
              <div className="mt-4">
                <div className="rounded-lg border border-border overflow-hidden">
                  <Button
                    size="icon"
                    variant="outline"
                    className="absolute top-6 right-6 z-10"
                    onClick={() => {
                      navigator.clipboard.writeText(currentCodeModal.code);
                      toast.success("Code copied to clipboard!");
                    }}
                  >
                    <Copy className="h-4 w-4" />
                  </Button>
                  <ScrollArea className="h-[60vh]">
                    <pre className="bg-muted p-4 text-sm">
                      <code>{currentCodeModal.code}</code>
                    </pre>
                  </ScrollArea>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
