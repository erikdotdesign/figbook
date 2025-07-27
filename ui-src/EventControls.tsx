import React from 'react';
import Control from './Control';

const EventControls = ({
  share,
  event,
  setEvent
}: {
  share: string;
  event: any;
  setEvent: (event: any) => void;
}) => {
  return (
    share === "event"
    ? <>
        <Control
          as="input"
          label="Name"
          placeholder="Event name..."
          value={event.name}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEvent({...event, name: e.target.value})} />
        <Control
          as="textarea"
          label="Details"
          placeholder="Event details..."
          value={event.details}
          onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setEvent({...event, details: e.target.value})} />
      </>
    : null
  )
}

export default EventControls;