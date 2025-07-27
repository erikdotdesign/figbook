import React, { useEffect, useState } from 'react';
import './App.css';
import ShareControl from './ShareControl';
import Control from './Control';
import Button from './Button';
import EmojiPicker from '@emoji-mart/react';
import customStyles from "./EmojiPicker.css?inline";

const App = () => {
  const [share, setShare] = useState("mood");
  const [post, setPost] = useState("");
  const [feeling, setFeeling] = useState("🎨");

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
                id="mood"
                label="Feeling"
                value={feeling} />
            : null
          }
        </div>
        {
          share === "post"
          ? <Control
              as="textarea"
              id="post"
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
        <Button
          type="primary">
          Share
        </Button>
      </div>
    </main>
  )
}

export default App;