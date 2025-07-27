import React from 'react';
import ColorControl from './ColorControl';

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
    ? <>
        <div className="c-control-group">
          {
            swatch.type === "solid"
            ? <ColorControl
                label="Color"
                value={swatch.solid}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSwatch({...swatch, solid: e.target.value})} />
            : <>
                <ColorControl
                  label="Gradient"
                  value={swatch.gradient[0]}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSwatch({...swatch, gradient: [e.target.value, swatch.gradient[1]]})} />
                <ColorControl
                  label=""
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
  )
}

export default SwatchControls;