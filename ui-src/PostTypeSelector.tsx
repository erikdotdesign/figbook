import React from 'react';
// import Control from './Control';
import Select from './Select';

const PostTypeSelector = ({
  ...props
}) => {
  const options = [{
    label: "Shout",
    value: "shout"
  },{
    label: "Status",
    value: "status"
  },{
    label: "Photo",
    value: "photo"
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
      label="Post">
      {
        options.map((opt) => (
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

export default PostTypeSelector;