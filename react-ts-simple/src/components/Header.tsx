type HeaderProps = {
  title: string;
};

function Header(props: HeaderProps) {
  return (
    <div>
      <h1>{props.title}</h1>
      <hr />
    </div>
  );
}

export default Header;
