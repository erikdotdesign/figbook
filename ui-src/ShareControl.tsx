import React from 'react';
// import Control from './Control';
import Select from './Select';

const ShareControl = ({
  ...props
}) => {
  const controlOptions = [{
    label: "Post",
    value: "post"
  },{
    label: "Mood",
    value: "mood"
  },{
    label: "Image",
    value: "image"
  },{
    label: "Event",
    value: "event"
  },{
    label: "A/B Poll",
    value: "poll"
  },{
    label: "Swatch",
    value: "swatch"
  }];

  return (
    <Select
      { ...props }
      label="Share">
      {
        controlOptions.map((opt) => (
          <option
            key={opt.value}
            value={opt.value}>
            {opt.label}
          </option>
        ))
      }
    </Select>
  )
}

export default ShareControl;