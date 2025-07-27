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
        <Tag
          { ...props }
          id={id}
          className="c-control__input">
          {children}
        </Tag>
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
          Tag === "select"
          ? <ControlAddon 
              type='right'
              readOnly={true}>
              <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#000"><path d="M480-344 240-584l56-56 184 184 184-184 56 56-240 240Z"/></svg>
            </ControlAddon>
          : null
        }
      </div>
    </div>
  )
}

export default Control;