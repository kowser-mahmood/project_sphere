import React from 'react';

const Divider = () => {
    return (
        <div className="flex items-center gap-3 text-xs text-muted-foreground">
              <div className="flex-1 h-px bg-border" />
              or
              <div className="flex-1 h-px bg-border" />
            </div>
    );
};

export default Divider;