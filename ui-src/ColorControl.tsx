import React from 'react';
import Control, { ControlProps } from './Control';

const ColorControl = ({
  children,
  ...props
}: ControlProps) => {
  return (
    <Control
      {...props}
      as="input"
      type="color"
      replacement={
        <div className="c-control__input">
          { props.value }
        </div>
      }
      right={
        <div style={{
          width: 20,
          height: 20,
          borderRadius: 100,
          background: props.value as string
        }} />
      }
      rightReadOnly={true} />
  )
}

export default ColorControl;