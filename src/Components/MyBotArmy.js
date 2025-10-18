import React from "react";
import BotCard from "./BotCard";

function MyBotArmy({ army, onRelease, onDelete }) {
  if (army.length === 0)
    return (
      <p className="text-center text-muted">
        No bots enlisted yet. Click on a bot to add it to your army!
      </p>
    );

  return (
    <div className="row g-4">
      {army.map(bot => (
        <div className="col-md-3" key={bot.id}>
          <BotCard
            bot={bot}
            onClick={() => onRelease(bot)}
            onDelete={() => onDelete(bot)}
          />
        </div>
      ))}
    </div>
  );
}

export default MyBotArmy;
