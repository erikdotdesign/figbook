import { PostType, Event } from '../types';
import React from 'react';
import Control from './Control';
import DateControl from './DateControl';
import TimeControl from './TimeControl';

const EventControls = ({
  postType,
  event,
  setEvent
}: {
  postType: PostType;
  event: Event;
  setEvent: (event: Event) => void;
}) => {
  return (
    postType === "event"
    ? <>
        <div className="c-control-group">
          <DateControl
            label="Date"
            value={event.date}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEvent({
              ...event, 
              date: e.target.value
            })} />
          <TimeControl
            label="Time"
            value={event.time}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEvent({
              ...event, 
              time: e.target.value
            })} />
        </div>
        <Control
          as="input"
          label="Name"
          placeholder="What's the event..."
          value={event.name}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEvent({
            ...event, 
            name: e.target.value
          })} />
        <Control
          as="input"
          type="text"
          label="Location"
          placeholder="Where's the event..."
          value={event.location}
          onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setEvent({
            ...event, 
            location: e.target.value
          })} />
      </>
    : null
  )
}

export default EventControls;