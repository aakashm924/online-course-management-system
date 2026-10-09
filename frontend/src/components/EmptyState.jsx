import Icon from "./Icon";

function EmptyState({ icon = "book", title, text, children }) {
    return (
        <div className="empty">
            <span className="empty-icon">
                <Icon name={icon} size={26} />
            </span>
            <h3>{title}</h3>
            {text && <p>{text}</p>}
            {children}
        </div>
    );
}

export default EmptyState;
