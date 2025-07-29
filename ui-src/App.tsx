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

import { lightThemeColors } from "../widget-src/style";

const defaultColor1 = lightThemeColors.blue;
const defaultColor2 = lightThemeColors.purple;
const defaultGradient1 = [lightThemeColors.blue, lightThemeColors.purple];
const defaultGradient2 = [lightThemeColors.purple, lightThemeColors.red]; 

const App = () => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [share, setShare] = useState("poll");
  const [post, setPost] = useState({
    text: "",
    background: {
      type: "solid",
      solid: defaultColor1,
      gradient: defaultGradient1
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
    solid: defaultColor1,
    gradient: defaultGradient1
  });
  const [poll, setPoll] = useState({
    type: "text",
    title: "",
    options: {
      a: {
        text: "",
        swatch: {
          type: "solid",
          name: "",
          solid: defaultColor1,
          gradient: defaultGradient1
        }
      },
      b: {
        text: "",
        swatch: {
          type: "solid",
          name: "",
          solid: defaultColor2,
          gradient: defaultGradient2
        }
      }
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
            share === "poll"
            ? <Select
                label="Options"
                value={poll.type}
                onChange={(e) => setPoll({...poll, type: e.target.value})}>
                <option value="text">Text</option>
                <option value="swatch">Swatch</option>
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