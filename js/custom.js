$(function () {
  let total = 4; // 이미지 개수 -> but 이렇게 쓰면 이미지 개수에 변동이 올때마다 직접 수동으로 여기를 고쳐줘야 함
  let total2 = $(".pic li").length;
  // length는 개수를 알려줌, 자동으로 이미지 개수를 입력할 수 있음

  let i = 0; // 시작순서 -> 0부터 시작하려고 함

  let stop = setInterval(function () {
    $(".pic li").stop().fadeOut();
    $(".pic li").eq(i).stop().fadeIn();
    // fadeIn/Out 앞에 stop을 안붙이면 이미지가 바뀔 때 흰색으로 반짝이는 효과가 느껴짐
    // fadeIn/Out 앞에 stop을 붙이면 반짝이는 느낌 없이 부드럽게 변환됨
    if (i == total - 1) {
      // total-1 -> 이미지 순번의 끝자리
      i = 0;
    } else {
      i++;
    }
    // .pic li를 숨기고 보이게 하는 걸 if문 보다 앞에 놓으면, 이미 css를 통해 1번째 이미지가 보이고 있는 상태이기 때문에, 1번째 이미지의 노출 시간이 다른 이미지들의 노출 시간보다 길어짐
    // >> 1번째 - 1번째 - 2번째 - 3번째 - ... 이런식
    // .pic li를 숨기고 보이게 하는 걸 if문 보다 밑에 놓으면, if문을 통해서 i가 1이 되기 때문에, 2번째 이미지부터 fadeIn이 적용됨
    // >> 1번째 - 2번째 - 3번째 - 4번째 - ... 이런식

    $(".pic li").stop().fadeOut();
    $(".pic li").eq(i).stop().fadeIn();
  }, 1500);

  $(".pic li").on("mouseenter", function () {
    clearInterval(stop);
  });
});
