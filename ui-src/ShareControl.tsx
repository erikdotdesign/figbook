import React from 'react';
import Control from './Control';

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
    value: "ab-poll"
  },{
    label: "Swatch",
    value: "swatch"
  }];

  return (
    <Control
      { ...props }
      as="select"
      label="Share"
      id="share">
      {
        controlOptions.map((opt) => (
          <option
            key={opt.value}
            value={opt.value}>
            {opt.label}
          </option>
        ))
      }
    </Control>
  )
}

export default ShareControl;