import React from "react";

function BotCard({ bot, onClick, onDelete }) {
  return (
    <div className="card shadow-sm border-primary h-100" onClick={onClick} style={{ cursor: "pointer" }}>
      <img
        src={bot.avatar_url}
        className="card-img-top"
        alt={bot.name}
        style={{ height: "200px", objectFit: "cover" }}
      />
      <div className="card-body text-center">
        <h5 className="card-title fw-bold">{bot.name}</h5>
        <p className="card-text text-secondary mb-1">{bot.bot_class}</p>
        <p className="small text-muted">
          <i className="bi bi-cpu"></i> {bot.health} HP | ⚔️ {bot.damage} | 🛡️ {bot.armor}
        </p>
        <button
          className="btn btn-sm btn-outline-danger mt-2"
          onClick={(e) => {
            e.stopPropagation(); 
            onDelete(bot);
          }}
        >
          <i className="bi bi-x-lg"></i> x
        </button>
      </div>
    </div>
  );
}

export default BotCard;
