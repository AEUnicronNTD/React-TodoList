import { useState }  from "react";

function EditForm({todo, editTodo}) {
    // 編輯表單一開始先顯示原本的待辦內容
    const [content, setContent] = useState(todo.content);

        const handleSubmit = (e) => {
            // 避免表單送出時重新整理頁面
            e.preventDefault();
            // 把新的文字和待辦事項 id 傳回父元件
            editTodo(todo.id, content)
        };

        return (
            <form className="create-form" onSubmit={handleSubmit}>
                <input
                    type="text"
                    placeholder="請輸入代辦事項"
                    value = {content}
                    onChange={(e) => {
                        // 每次輸入文字時，同步更新 content
                        setContent(e.target.value);
                    }}
                />
                <button type="submit">完成</button>
            </form>
        )
    }

export default EditForm;