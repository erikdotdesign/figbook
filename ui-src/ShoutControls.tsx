import { PostType, Shout, SwatchType } from '../types';
import React from 'react';
import ColorControl from './ColorControl';
import Control from './Control';
import Select from './Select';

const ShoutControls = ({
  postType,
  shout,
  setShout
}: {
  postType: PostType;
  shout: Shout;
  setShout: (shout: Shout) => void;
}) => {
  return (
    postType === "shout"
    ? <>
        <div className="c-control-group">
          <Select
            label="Background"
            value={shout.background.type}
            onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setShout({
              ...shout, 
              background: {
                ...shout.background, 
                type: e.target.value as SwatchType
              }
            })}>
            <option value="solid">Solid</option>
            <option value="gradient">Gradient</option>
          </Select>
          {
            shout.background.type === "solid"
            ? <ColorControl
                small
                value={shout.background.solid}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setShout({
                  ...shout, 
                  background: { 
                    ...shout.background, 
                    solid: e.target.value 
                  }
                })} />
            : shout.background.gradient.map((color: string, colorIndex: number) => (
                <ColorControl
                  small
                  value={color}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                    const updatedGradient = [...shout.background.gradient];
                    updatedGradient[colorIndex] = e.target.value;
                    setShout({
                      ...shout, 
                      background: {
                        ...shout.background,
                        gradient: updatedGradient
                      }
                    });
                  }} />
              ))
          }
        </div>
        <Control
          as="textarea"
          label="Text"
          placeholder="What's on your mind..."
          onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setShout({
            ...shout,
            text: e.target.value
          })} />
      </>
    : null
  )
}

export default ShoutControls;