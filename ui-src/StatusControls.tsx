import { PostType, Status } from '../types';
import React, { useEffect } from 'react';
import EmojiPicker from '@emoji-mart/react';
import customStyles from "./EmojiPicker.css?inline";

const StatusControls = ({
  postType,
  setStatus
}: {
  postType: PostType;
  setStatus: (status: Status) => void;
}) => {

  useEffect(() => {
    if (postType === "status") {
      const emojiPicker = document.querySelector('em-emoji-picker');
      const shadow = emojiPicker?.shadowRoot;
      const style = document.createElement('style');
      style.textContent = customStyles;
      shadow?.appendChild(style);
    }
  }, [postType]);

  return (
    postType === "status"
    ? <EmojiPicker
        skinTonePosition="none"
        previewPosition="none"
        navPosition="none"
        dynamicWidth={true}
        icons="outline"
        onEmojiSelect={(e: any) => setStatus(e.native)} />
    : null
  )
}

export default StatusControls;