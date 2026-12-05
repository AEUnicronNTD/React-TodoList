import { useState } from 'react';

function CreateForm({ addTodo }) {
    const [content, setContent] = useState('');
     // content 會保存輸入框目前的文字
    const handleSubmit = (e) => {
        // 避免表單送出時重新整理頁面
        e.preventDefault();
        // 把輸入的內容交給父元件新增待辦事項
        addTodo(content);
        // 新增完成後清空輸入框
        setContent('');
    };


return (
    <form className='create-form' onSubmit={ handleSubmit }>
        <input 
            type="text" 
            placeholder='請輸入代辦事項'
            value={ content }
            onChange={(e) => {
                // 每次輸入文字時，同步更新 content
                setContent( e.target.value );
                }}
            />    
            <button type="submit">加入</button>
        </form>
    );
}    

export default CreateForm;