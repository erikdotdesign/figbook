import { PostType, Swatch, SwatchType } from '../types';
import React from 'react';
import ColorControl from './ColorControl';
import Control from './Control';
import Select from './Select';

const SwatchControls = ({
  postType,
  swatch,
  setSwatch
}: {
  postType: PostType;
  swatch: Swatch;
  setSwatch: (swatch: Swatch) => void;
}) => {
  return (
    postType === "swatch"
    ? <div className="c-control-group">
        <Control
          as="input"
          type="text"
          label="Swatch"
          placeholder="Name of the swatch..."
          value={swatch.name}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSwatch({
            ...swatch, 
            name: e.target.value
          })} />
        <div className="c-control-group">
          <Select
            value={swatch.type}
            onChange={(e) => setSwatch({
              ...swatch, 
              type: e.target.value as SwatchType
            })}>
            <option value="solid">Solid</option>
            <option value="gradient">Gradient</option>
          </Select>
          {
            swatch.type === "solid"
            ? <ColorControl
                small
                value={swatch.solid}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSwatch({
                  ...swatch, 
                  solid: e.target.value
                })} />
            : swatch.gradient.map((color: string, colorIndex: number) => (
                <ColorControl
                  small
                  value={color}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                    const updatedGradient = [...swatch.gradient];
                    updatedGradient[colorIndex] = e.target.value;
                    setSwatch({...swatch, gradient: updatedGradient});
                  }} />
              ))
          }
          {/* <div 
            className="c-app__swatch"
            style={{
              background: swatch.type === "solid" ? swatch.solid : `linear-gradient(90deg, ${swatch.gradient[0]}, ${swatch.gradient[1]})`
            }} /> */}
        </div>
      </div>
    : null
  )
}

export default SwatchControls;