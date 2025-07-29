import { PostType, Poll, PollOption, PollOptions } from '../types';
import React from 'react';
import ColorControl from './ColorControl';
import Control from './Control';
import Select from './Select';

const PollControls = ({
  postType,
  poll,
  setPoll
}: {
  postType: PostType;
  poll: Poll;
  setPoll: (poll: Poll) => void;
}) => {
  return (
    postType === "poll"
    ? <>
        <Control
          as="input"
          label="Title"
          placeholder="Poll title..."
          value={poll.title}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setPoll({...poll, title: e.target.value})} />
        <>
          {
            Object.keys(poll.options).map((ab) => {
              const displayOption = ab.toUpperCase();
              const option = poll.options[ab as keyof PollOptions];
              if (poll.type === "text") {
                return (
                  <Control
                    key={ab}
                    as="input"
                    type="text"
                    label={`Option ${displayOption}`}
                    placeholder={`Poll option ${displayOption}...`}
                    value={option.text}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setPoll({
                      ...poll, 
                      options: { 
                        ...poll.options, 
                        [ab]: {
                          ...option,
                          text: e.target.value
                        }
                      } 
                    })} />
                )
              } else if (poll.type === "swatch") {
                const swatch = option.swatch;
                return (
                  <div className="c-control-group">
                    <Control
                      as="input"
                      type="text"
                      label={`Option ${displayOption}`}
                      placeholder={`Swatch ${displayOption} name...`}
                      value={swatch.name}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) => setPoll({
                        ...poll, 
                        options: { 
                          ...poll.options, 
                          [ab]: {
                            ...option,
                            swatch: {
                              ...swatch,
                              name: e.target.value
                            }
                          }
                        } 
                      })} />
                    <div className="c-control-group">
                      <Select
                        value={swatch.type}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setPoll({
                          ...poll, 
                          options: { 
                            ...poll.options, 
                            [ab]: {
                              ...option,
                              swatch: {
                                ...swatch,
                                type: e.target.value
                              }
                            }
                          } 
                        })}>
                        <option value="solid">Solid</option>
                        <option value="gradient">Gradient</option>
                      </Select>
                      {
                        swatch.type === "solid"
                        ? <ColorControl
                            small
                            value={swatch.solid}
                            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setPoll({
                              ...poll, 
                              options: { 
                                ...poll.options, 
                                [ab]: {
                                  ...option,
                                  swatch: {
                                    ...swatch,
                                    solid: e.target.value
                                  }
                                }
                              } 
                            })} />
                        : swatch.gradient.map((color: string, colorIndex: number) => (
                            <ColorControl
                              key={colorIndex}
                              small
                              value={color}
                              onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                                const updatedGradient = [...swatch.gradient];
                                updatedGradient[colorIndex] = e.target.value;
                                setPoll({
                                  ...poll,
                                  options: {
                                    ...poll.options,
                                    [ab]: {
                                      ...option,
                                      swatch: {
                                        ...swatch,
                                        gradient: updatedGradient,
                                      },
                                    },
                                  },
                                });
                              }} />
                          ))
                      }
                    </div>
                  </div>
                )
              }
            })
          }
        </>
      </>
    : null
  )
}

export default PollControls;