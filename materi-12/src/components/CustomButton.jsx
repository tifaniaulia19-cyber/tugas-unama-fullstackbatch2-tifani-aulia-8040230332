// Function component tombol yang meneruskan atribut lain lewat rest props.
export default function CustomButton({
  children,
  variant = 'primary',
  className = '',
  type = 'button',
  ...rest
}) {
  return (
    <button
      type={type}
      className={`tombol tombol--${variant} ${className}`.trim()}
      {...rest}
    >
      {children}
    </button>
  );
}
