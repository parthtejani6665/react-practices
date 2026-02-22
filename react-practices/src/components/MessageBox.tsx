interface MessageBoxProps {
    message: string;
    type: boolean;
}

function MessageBox ( props: MessageBoxProps) {
    return (
        <div>
            <p>{props.message}</p>
            <strong>
                {props.type ? "Serious" : "Casual"}
            </strong>
        </div>
    );
}

export default MessageBox;