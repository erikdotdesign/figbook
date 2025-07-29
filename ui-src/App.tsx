import React, { useEffect, useState, useRef } from 'react';
import { formatToYYYYMMDD, formatToHHMM } from './helpers';
import './App.css';
import ShareControl from './ShareControl';
import Control from './Control';
import Button from './Button';
import Select from './Select';
import MoodControls from './MoodControls';
import PostControls from './PostControls';
import EventControls from './EventControls';
import SwatchControls from './SwatchControls';
import PollControls from './PollControls';
import ImageControls from './ImageControls';

const App = () => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [share, setShare] = useState("poll");
  const [post, setPost] = useState({
    text: "",
    background: {
      type: "solid",
      solid: "#29B6F6",
      gradient: ["#29B6F6", "#0288D1"]
    }
  });
  const [mood, setMood] = useState("🎨");
  const [event, setEvent] = useState({
    date: formatToYYYYMMDD(Date.now()),
    time: formatToHHMM(Date.now()),
    name: "",
    location: ""
  });
  const [swatch, setSwatch] = useState({
    type: "solid",
    name: "",
    solid: "#29B6F6",
    gradient: ["#29B6F6", "#0288D1"]
  });
  const [poll, setPoll] = useState({
    type: "text",
    title: "",
    // options: {
    //   a: {
    //     text: "",
    //     solid: "#29B6F6",
    //     gradient: ["#ffffff", "#000000"]
    //   },
    //   b: {
    //     text: "",
    //     solid: "#0288D1",
    //     gradient: ["#29B6F6", "#0288D1"]
    //   }
    // }
    options: {
      text: { a: { value: "" }, b: { value: "" } },
      color: { a: { name: "", value: "#29B6F6" }, b: { name: "", value: "#0288D1" }},
      gradient: { a: {name: "", value: ["#ffffff", "#000000"]}, b: {name: "", value: ["#29B6F6", "#0288D1"]} }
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
                icon
                modifier="emoji"
                disabled={true}
                as="input"
                value={mood} />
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
          post={post}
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
      </div>
      <div className="c-app__footer">
        <Button
          type="primary">
          Share
        </Button>
      </div>
    </main>
  )
}

export default App;