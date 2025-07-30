import { PostType, Photo } from '../types';
import React from 'react';
import Control from './Control';

const PhotoControls = ({
  postType,
  inputRef,
  handleFileChange,
  photo,
  setPhoto
}: {
  postType: PostType;
  inputRef: any;
  handleFileChange: any;
  photo: Photo;
  setPhoto: (photo: Photo) => void;
}) => {

  const removeImage = (e: any) => {
    e.preventDefault(); 
    setPhoto({name: "Add image", url: ""}); 
    inputRef.current.value = '';
  }

  return (
    postType === "photo"
    ? <>
        <Control
          label="Photo"
          inputRef={inputRef}
          as="input"
          type="file"
          accept="image/png, image/jpeg"
          onChange={handleFileChange}
          // left={
          //   <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#000"><path d="M200-120q-33 0-56.5-23.5T120-200v-560q0-33 23.5-56.5T200-840h560q33 0 56.5 23.5T840-760v560q0 33-23.5 56.5T760-120H200Zm0-80h560v-560H200v560Zm40-80h480L570-480 450-320l-90-120-120 160Zm-40 80v-560 560Z"/></svg>
          // }
          right={
            photo.url
            ? <div onClick={removeImage}><svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#000"><path d="m256-200-56-56 224-224-224-224 56-56 224 224 224-224 56 56-224 224 224 224-56 56-224-224-224 224Z"/></svg></div>
            : <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#000"><path d="M440-440H200v-80h240v-240h80v240h240v80H520v240h-80v-240Z"/></svg>
          }
          rightReadOnly={photo.url === ""}
          leftReadOnly={true}
          replacement={
            <div className='c-control__input h-pointer c-control__input--right'>
              { photo.name }
            </div>
          } />
        {
          photo.url
          ? <div className="c-app__image-preview">
              <div style={{
                  backgroundImage: `url(${photo.url})`
                }} />
              <div style={{
                background: `rgba(0,0,0,0.5)`,
                backdropFilter: `blur(25px)`
              }} />
              <div style={{
                  backgroundImage: `url(${photo.url})`
                }} />
            </div>
          : null
        }
      </>
    : null
  )
}

export default PhotoControls;