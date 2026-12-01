export default function Avatar({ src, label, size = 64 }) {

    if (src) {
        return (
            <img
                src={src}
                alt={label}
                width={size}
                height={size}
            />
        );
    }

    return (
        <div
            style={{ width: size, height: size }}
            className="avatar-fallback"
        >
            {(label || "?").slice(0, 3).toUpperCase()}
        </div>
    );
}