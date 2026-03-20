
    var container = document.querySelector('#anime-watch-block');
    var content = document.querySelector('#anime-episode-block');
    var scrollLeftBtn = document.querySelector('.left');
    var scrollRightBtn = document.querySelector('.right');

    scrollLeftBtn.addEventListener('click', function() {
      container.scrollBy({ left: -200, behavior: 'smooth' }); // 根据需要调整滚动的距离
    });

    scrollRightBtn.addEventListener('click', function() {
      container.scrollBy({ left: 200, behavior: 'smooth' }); // 根据需要调整滚动的距离
    });

    // 监听内容宽度的变化，根据内容是否超出容器来显示或隐藏箭头按钮
    function updateScrollButtons() {
      if (content.scrollWidth > container.clientWidth) {
        scrollLeftBtn.style.display = 'block';
        scrollRightBtn.style.display = 'block';
      } else {
        scrollLeftBtn.style.display = 'none';
        scrollRightBtn.style.display = 'none';
      }
    }

    window.addEventListener('resize', updateScrollButtons);
    updateScrollButtons();
