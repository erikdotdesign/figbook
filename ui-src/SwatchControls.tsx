import React from 'react';
import ColorControl from './ColorControl';
import Control from './Control';

const SwatchControls = ({
  share,
  swatch,
  setSwatch
}: {
  share: string;
  swatch: any;
  setSwatch: (swatch: any) => void;
}) => {
  return (
    share === "swatch"
    ? <div className="c-control-group">
        <Control
          as="input"
          type="text"
          label="Swatch"
          placeholder="Name of the swatch..."
          value={swatch.name}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSwatch({...swatch, name: e.target.value})} />
        <>
          {
            swatch.type === "solid"
            ? <ColorControl
                small
                value={swatch.solid}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSwatch({...swatch, solid: e.target.value})} />
            : <>
                <ColorControl
                  small
                  value={swatch.gradient[0]}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSwatch({...swatch, gradient: [e.target.value, swatch.gradient[1]]})} />
                <ColorControl
                  small
                  value={swatch.gradient[1]}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSwatch({...swatch, gradient: [swatch.gradient[0], e.target.value]})} />
              </>
          }
        </>
        {/* <div 
          className="c-app__swatch"
          style={{
            background: swatch.type === "solid" ? swatch.solid : `linear-gradient(90deg, ${swatch.gradient[0]}, ${swatch.gradient[1]})`
          }} /> */}
      </div>
    : null
  )
}

export default SwatchControls;