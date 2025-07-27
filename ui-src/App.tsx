import React, { useEffect, useState, useRef } from 'react';
import { formatToYYYYMMDD } from './helpers';
import './App.css';
import ShareControl from './ShareControl';
import Control from './Control';
import Button from './Button';
import Select from './Select';
import DateControl from './DateControl';
import ColorInput from './ColorControl';
import MoodControls from './MoodControls';
import PostControls from './PostControls';
import EventControls from './EventControls';
import SwatchControls from './SwatchControls';
import PollControls from './PollControls';
import ImageControls from './ImageControls';

const App = () => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [share, setShare] = useState("image");
  const [post, setPost] = useState("");
  const [mood, setMood] = useState("🎨");
  const [event, setEvent] = useState({
    timestamp: Date.now(),
    name: "",
    details: ""
  });
  const [swatch, setSwatch] = useState({
    type: "solid",
    solid: "#1877F2",
    gradient: ["#1877F2", "#052D61"]
  });
  const [poll, setPoll] = useState({
    type: "text",
    title: "",
    options: {
      text: { a: "", b: "" },
      color: { a: "#1877F2", b: "#052D61"},
      gradient: { a: ["#ffffff", "#000000"], b: ["#1877F2", "#052D61"] }
    }
  });
  const [image, setImage] = useState({
    name: "Add image",
    url: ""
  });

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Preview in UI
    const reader = new FileReader();
    reader.onload = () => setImage({name: file.name, url: reader.result as string});
    reader.readAsDataURL(file);
    // Send to plugin
    // const bytes = new Uint8Array(await file.arrayBuffer());
    // parent.postMessage({ pluginMessage: { type: 'upload-image', bytes } }, '*');
  };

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
                label="Mood"
                value={mood} />
            : null
          }
          {
            share === "event"
            ? <DateControl
                label="Date"
                value={formatToYYYYMMDD(event.timestamp)}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEvent({...event, timestamp: e.target.valueAsNumber})} />
            : null
          }
          {
            share === "swatch"
            ? <Select
                label="Swatch"
                value={swatch.type}
                onChange={(e) => setSwatch({...swatch, type: e.target.value})}>
                <option value="solid">Solid</option>
                <option value="gradient">Gradient</option>
              </Select>
            : null
          }
          {
            share === "poll"
            ? <Select
                label="Options"
                value={poll.type}
                onChange={(e) => setPoll({...poll, type: e.target.value})}>
                <option value="text">Text</option>
                <option value="color">Color</option>
                <option value="gradient">Gradient</option>
              </Select>
            : null
          }
        </div>
        <PostControls
          share={share}
          setPost={setPost} />
        <MoodControls
          share={share}
          setMood={setMood} />
        <EventControls
          share={share}
          event={event}
          setEvent={setEvent} />
        <SwatchControls
          share={share}
          swatch={swatch}
          setSwatch={setSwatch} />
        <PollControls
          share={share}
          poll={poll}
          setPoll={setPoll} />
        <ImageControls
          share={share}
          inputRef={fileInputRef}
          handleFileChange={handleFileChange}
          image={image}
          setImage={setImage}/>
        <Button
          type="primary">
          Share
        </Button>
      </div>
    </main>
  )
}

export default App;