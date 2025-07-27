import React, { useEffect, useState } from 'react';
import { formatToYYYYMMDD } from './helpers';
import './App.css';
import ShareControl from './ShareControl';
import Control from './Control';
import Button from './Button';
import EmojiPicker from '@emoji-mart/react';
import customStyles from "./EmojiPicker.css?inline";

const App = () => {
  const [share, setShare] = useState("swatch");
  const [post, setPost] = useState("");
  const [feeling, setFeeling] = useState("🎨");
  const [event, setEvent] = useState({
    timestamp: Date.now(),
    name: "",
    details: "",
    reservations: []
  });
  const [swatch, setSwatch] = useState({
    type: "solid",
    solid: "#1877F2",
    gradient: ["#1877F2", "#052D61"]
  });

  useEffect(() => {
    if (share === "mood") {
      const emojiPicker = document.querySelector('em-emoji-picker');
      const shadow = emojiPicker.shadowRoot;
      const style = document.createElement('style');
      style.textContent = customStyles;
      shadow.appendChild(style);
    }
  }, [share]);

  return (
    <main className="c-app">
      <div className="c-app__body">
        <div className="c-app__logo">
          figbook
        </div>
        <div className="c-control-group">
          <ShareControl
            value={share}
            onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setShare(e.target.value)} />
          {
            share === "mood"
            ? <Control
                modifier="emoji"
                disabled={true}
                as="input"
                id="mood-feeling"
                label="Feeling"
                value={feeling} />
            : null
          }
          {
            share === "event"
            ? <Control
                type="date"
                as="input"
                id="event-date"
                label="Date"
                rightReadOnly={true}
                value={formatToYYYYMMDD(event.timestamp)}
                onChange={(e) => setEvent({...event, timestamp: e.target.valueAsNumber})} />
            : null
          }
          {
            share === "swatch"
            ? <Control
                as="select"
                id="swatch-type"
                label="Swatch"
                value={swatch.type}
                onChange={(e) => setSwatch({...swatch, type: e.target.value})}>
                <option value="solid">Solid</option>
                <option value="gradient">Gradient</option>
              </Control>
            : null
          }
        </div>
        {
          share === "post"
          ? <Control
              as="textarea"
              id="post-text"
              label="Text"
              placeholder="What's on your mind..."
              onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setPost(e.target.value)} />
          : null
        }
        {
          share === "mood"
          ? <EmojiPicker
              skinTonePosition="none"
              previewPosition="none"
              navPosition="none"
              dynamicWidth={true}
              icons="outline"
              onEmojiSelect={(e) => setFeeling(e.native)} />
          : null
        }
        {
          share === "event"
          ? <>
              <Control
                as="input"
                id="event-name"
                label="Name"
                placeholder="Event name..."
                value={event.name}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEvent({...event, name: e.target.value})} />
              <Control
                as="textarea"
                id="event-details"
                label="Details"
                placeholder="Event details..."
                value={event.details}
                onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setEvent({...event, details: e.target.value})} />
            </>
          : null
        }
        {
          share === "swatch"
          ? <>
              <div className="c-control-group">
                {
                  swatch.type === "solid"
                  ? <Control
                      as="input"
                      type="color"
                      id="swatch-color"
                      label="Color"
                      value={swatch.solid}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSwatch({...swatch, solid: e.target.value})} />
                  : <>
                      <Control
                        as="input"
                        type="color"
                        id="swatch-gradient-0"
                        label="Color 1"
                        value={swatch.gradient[0]}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSwatch({...swatch, gradient: [e.target.value, swatch.gradient[1]]})} />
                      <Control
                        as="input"
                        type="color"
                        id="swatch-gradient-1"
                        label="Color 2"
                        value={swatch.gradient[1]}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSwatch({...swatch, gradient: [swatch.gradient[0], e.target.value]})} />
                    </>
                }
              </div>
              <div 
                className="c-app__swatch"
                style={{
                  background: swatch.type === "solid" ? swatch.solid : `linear-gradient(90deg, ${swatch.gradient[0]}, ${swatch.gradient[1]})`
                }} />
            </>
          : null
        }
        <Button
          type="primary">
          Share
        </Button>
      </div>
    </main>
  )
}

export default App;