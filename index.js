let body = document.getElementById("body");
const posts = [
    {
        name: "Vincent van Gogh",
        username: "vincey1853",
        location: "Zundert, Netherlands",
        avatar: "images/avatar-vangogh.jpg",
        post: "images/post-vangogh.jpg",
        comment: "just took a few mushrooms lol",
        likes: 21
    },
    {
        name: "Gustave Courbet",
        username: "gus1819",
        location: "Ornans, France",
        avatar: "images/avatar-courbet.jpg",
        post: "images/post-courbet.jpg",
        comment: "i'm feelin a bit stressed tbh",
        likes: 4
    },
    {
        name: "Joseph Ducreux",
        username: "jd1735",
        location: "Paris, France",
        avatar: "images/avatar-ducreux.jpg",
        post: "images/post-ducreux.jpg",
        comment: "gm friends! which coin are YOU stacking up today?? post below and WAGMI!",
        likes: 152
    }
]
for (let i of posts) {
    body.innerHTML += `
            <section>
        <div class="post-author">
            <img src="${i.avatar}" class="post-author-img">
            <div class="post-author-container">
                <p class="post-author-name">${i.name}</p>
                <p class="post-author-location">${i.location}</p>
            </div>
        </div>
        <div class="img-container">
            <img src="${i.post}">
        </div>
        <div class="post-btns">
            <a href="www.kagi.com" ><img class="post-btn" src="images/icon-heart.png"></a>
            <a href="www.kagi.com" ><img class="post-btn" src="images/icon-comment.png"></a>
            <a href="www.kagi.com" ><img class="post-btn" src="images/icon-dm.png"></a>
        </div>
        <div class="comments">
            <div class="comment-container">
                <p class="likes-count">${i.likes} likes</p>
                <span class="comment-username">${i.username}</span>
                <span class="comment">${i.comment}</span>
            </div>
        </div>
    </section>
    `
}
