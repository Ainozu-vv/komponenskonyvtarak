import React from 'react'
import { Alert, Radio, RadioGroup, Slider } from "@heroui/react";
const Demos = () => {
  return (
    <>
     <div>
        <div class="bg-sky-50">asdasd</div>
        <div class="bg-sky-100">asdasd</div>
        <div class="bg-sky-200">asdasd</div>
        <div class="bg-sky-300">asdasd</div>
        <div class="bg-sky-400">asdasd</div>
        <div class="bg-sky-500">asdasd</div>
        <div class="bg-sky-600">asdasd</div>
        <div class="bg-sky-700">asdasd</div>
        <div class="bg-sky-800">asdasd</div>
        <div class="bg-sky-900">asdasd</div>
        <div class="bg-sky-950">asdasd</div>
      </div>
      <div className="flex items-center justify-center w-full">
        <div className="flex flex-col w-full">
          {[
            "default",
            "primary",
            "secondary",
            "success",
            "warning",
            "danger",
          ].map((color) => (
            <div key={color} className="w-full flex items-center my-3">
              <Alert color={color} title={`This is a ${color} alert`} />
            </div>
          ))}
        </div>
      </div>

      <RadioGroup
        label="Select your favorite city"
        onValueChange={(c) => setCity(c)}
      >
        <Radio value="buenos-aires">Buenos Aires</Radio>
        <Radio value="sydney">Sydney</Radio>
        <Radio value="san-francisco">San Francisco</Radio>
        <Radio value="london">London</Radio>
        <Radio value="tokyo">Tokyo</Radio>
      </RadioGroup>
      {city}
      <Slider
        className="max-w-md"
        defaultValue={rate}
        label="Temperature"
        maxValue={5}
        minValue={0}
        step={1}
        onChange={(r) => setRate(r)}
      />
      <>{rate}</>
    </>
  )
}

export default Demos