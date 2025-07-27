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
            ["a","b"].map((option) => {
              const displayOption = option.toUpperCase();
              const optionValues = poll.options[poll.type as keyof typeof poll.options];
              const optionValue = optionValues[option as "a" | "b"];
              return (
                poll.type === "gradient"
                ? <div 
                    key={option}
                    className="c-control-group">
                    {
                      (optionValue as string[]).map((color: string, colorIndex: number) => (
                        <ColorControl
                          key={colorIndex}
                          label={`${colorIndex === 0 ? `Option ${displayOption}` : ''}`}
                          value={color}
                          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setPoll({...poll, 
                            options: { 
                              ...poll.options, 
                              [poll.type]: {
                                ...optionValues,
                                [option]: colorIndex === 0 ? [e.target.value, optionValue[1]] : [optionValue[0], e.target.value]
                              }
                            } 
                          })} />
                      ))
                    }
                  </div>
                : poll.type === "text"
                  ? <Control
                      key={option}
                      as="input"
                      type={poll.type}
                      label={`Option ${displayOption}`}
                      placeholder={`Poll option ${displayOption}...`}
                      value={optionValue}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) => setPoll({...poll, 
                        options: { 
                          ...poll.options, 
                          [poll.type]: {
                            ...optionValues,
                            [option]: e.target.value
                          }
                        } 
                      })} />
                  : <ColorControl
                      key={option}
                      label={`Option ${displayOption}`}
                      value={optionValue}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) => setPoll({...poll, 
                        options: { 
                          ...poll.options, 
                          [poll.type]: {
                            ...optionValues,
                            [option]: e.target.value
                          }
                        } 
                      })} />

              )
            })
          }
        </>
      </>
    : null
  )
}

export default PollControls;