import React from 'react';
import ControlAddon from './ControlAddon';
import './Control.css';

const Control = ({
  onClick,
  id,
  label,
  as: Tag = 'input',
  children,
  modifier,
  left,
  leftReadOnly,
  right,
  rightReadOnly,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement> & {
  onClick?: () => void;
  id: string;
  label: string;
  as?: "input" | "select" | "textarea";
  children?: React.ReactNode;
  modifier?: string;
  left?: React.ReactNode;
  leftReadOnly?: boolean;
  right?: React.ReactNode;
  rightReadOnly?: boolean;
}) => {
  return (
    <div className={`c-control ${modifier ? `c-control--${modifier}` : ""}`}>
      <label 
        className="c-control__label">
        { label }
      </label>
      <div className="c-control__input-wrap">
        {
          props.type === "color"
          ? <>
              <Tag
                value={props.value}
                type="text"
                disabled={true}
                className="c-control__input" />
              <Tag
                { ...props }
                id={id}
                className="c-control__input" />
            </>
          : <Tag
              { ...props }
              id={id}
              className={`c-control__input ${right ? "c-control__input--right" : ""} ${left ? "c-control__input--left" : ""}`}>
              {children}
            </Tag>
        }
        {
          left
          ? <ControlAddon 
              type='left'
              readOnly={leftReadOnly}>
              { left }
            </ControlAddon>
          : null
        }
        {
          right
          ? <ControlAddon 
              type='right'
              readOnly={rightReadOnly}>
              { right }
            </ControlAddon>
          : null
        }
        {
          Tag === "select" && !right
          ? <ControlAddon 
              type='right'
              readOnly={true}>
              <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#000"><path d="M480-344 240-584l56-56 184 184 184-184 56 56-240 240Z"/></svg>
            </ControlAddon>
          : null
        }
        {
          props.type === "date" && !right
          ? <ControlAddon 
              type='right'
              readOnly={true}>
              <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#000"><path d="M580-240q-42 0-71-29t-29-71q0-42 29-71t71-29q42 0 71 29t29 71q0 42-29 71t-71 29ZM200-80q-33 0-56.5-23.5T120-160v-560q0-33 23.5-56.5T200-800h40v-80h80v80h320v-80h80v80h40q33 0 56.5 23.5T840-720v560q0 33-23.5 56.5T760-80H200Zm0-80h560v-400H200v400Zm0-480h560v-80H200v80Zm0 0v-80 80Z"/></svg>
            </ControlAddon>
          : null
        }
        {
          props.type === "color" && !right
          ? <ControlAddon 
              type='right'
              readOnly={true}>
              <div style={{
                width: 20,
                height: 20,
                borderRadius: 100,
                background: props.value as string
              }} />
            </ControlAddon>
          : null
        }
      </div>
    </div>
  )
}

export default Control;