import React from 'react';
import ColorControl from './ColorControl';
import Control from './Control';

const PollControls = ({
  share,
  poll,
  setPoll
}: {
  share: string;
  poll: any;
  setPoll: (poll: any) => void;
}) => {
  return (
    share === "poll"
    ? <>
        <Control
          as="input"
          label="Title"
          placeholder="Poll title..."
          value={poll.title}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setPoll({...poll, title: e.target.value})} />
        <>
          {
            ["a","b"].map((opt) => {
              const displayOption = opt.toUpperCase();
              const options = poll.options[poll.type as keyof typeof poll.options];
              const option = options[opt as "a" | "b"];
              const optionValue = option.value;
              const optionName = option.name;
              return (
                <div className='c-control-group'>
                  {
                    poll.type === "gradient" || poll.type === "color"
                    ? <Control
                        as="input"
                        label={`Option ${displayOption}`}
                        placeholder="Swatch name..."
                        value={optionName}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setPoll({...poll, 
                          options: { 
                            ...poll.options, 
                            [poll.type]: {
                              ...options,
                              [opt]: {
                                ...option,
                                name: e.target.value
                              }
                            }
                          } 
                        })} />
                    : null
                  }
                  {
                    poll.type === "gradient"
                  ? <div 
                      key={opt}
                      className="c-control-group">
                      {
                        (optionValue as string[]).map((color: string, colorIndex: number) => (
                          <ColorControl
                            small
                            key={colorIndex}
                            // label={`${colorIndex === 0 ? `Swatch ${displayOption}` : ''}`}
                            value={color}
                            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setPoll({...poll, 
                              options: { 
                                ...poll.options, 
                                [poll.type]: {
                                  ...options,
                                  [opt]: {
                                    ...option,
                                    value: colorIndex === 0 ? [e.target.value, optionValue[1]] : [optionValue[0], e.target.value]
                                  }
                                }
                              } 
                            })} />
                        ))
                      }
                    </div>
                  : poll.type === "text"
                    ? <Control
                        key={opt}
                        as="input"
                        type={poll.type}
                        label={`Option ${displayOption}`}
                        placeholder={`Poll option ${displayOption}...`}
                        value={optionValue}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setPoll({...poll, 
                          options: { 
                            ...poll.options, 
                            [poll.type]: {
                              ...options,
                              [opt]: {
                                ...option,
                                value: e.target.value
                              }
                            }
                          } 
                        })} />
                    : <ColorControl
                        key={opt}
                        small
                        // label={`Swatch ${displayOption}`}
                        value={optionValue}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setPoll({...poll, 
                          options: { 
                            ...poll.options, 
                            [poll.type]: {
                              ...options,
                              [opt]: {
                                ...option,
                                value: e.target.value
                              }
                            }
                          } 
                        })} />
                  }
                </div>
              )
            })
          }
        </>
      </>
    : null
  )
}

export default PollControls;