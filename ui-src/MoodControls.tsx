import React, { useEffect } from 'react';
import EmojiPicker from '@emoji-mart/react';
import customStyles from "./EmojiPicker.css?inline";

const MoodControls = ({
  share,
  setMood
}: {
  share: string;
  setMood: (mood: string) => void;
}) => {

  useEffect(() => {
    if (share === "mood") {
      const emojiPicker = document.querySelector('em-emoji-picker');
      const shadow = emojiPicker?.shadowRoot;
      const style = document.createElement('style');
      style.textContent = customStyles;
      shadow?.appendChild(style);
    }
  }, [share]);

  return (
    share === "mood"
    ? <EmojiPicker
        skinTonePosition="none"
        previewPosition="none"
        navPosition="none"
        dynamicWidth={true}
        icons="outline"
        onEmojiSelect={(e: any) => setMood(e.native)} />
    : null
  )
}

export default MoodControls;