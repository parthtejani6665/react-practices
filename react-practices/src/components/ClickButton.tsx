import type React from "react";


type ClickButtonProps = {
    lable: string;
    count: number;
    onButtonClick: (value: number) => void;
};

function ClickButton({ lable, count, onButtonClick }: ClickButtonProps) {
    function handleClick(e: React.MouseEvent<HTMLButtonElement>) {
        onButtonClick(count + 1);
    }

    return (
        <button
            style={{
                padding: "10px 20px",
                fontSize: "16px",
                cursor: "pointer",
                margin: "10px",
            }}
            onClick={handleClick}
        >
            {lable} ({count})
        </button>
    );  
}

export default ClickButton;