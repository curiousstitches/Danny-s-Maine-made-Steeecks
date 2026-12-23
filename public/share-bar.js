(function(){
  var url = 'https://steeecks-of-maine.com' + location.pathname;
  var fb = document.getElementById('shareFacebook');
  if (fb) fb.href = 'https://www.facebook.com/sharer/sharer.php?u=' + encodeURIComponent(url);
  var sms = document.getElementById('shareText');
  if (sms) sms.href = 'sms:?&body=' + encodeURIComponent('Check out Mr Steeeck — handmade walking sticks from Hudson, Maine: ' + url);
  var copy = document.getElementById('shareCopy');
  if (copy){
    copy.addEventListener('click', function(){
      var done = function(){
        copy.textContent = 'Link copied!';
        setTimeout(function(){ copy.textContent = 'Copy link'; }, 2200);
      };
      if (navigator.clipboard && window.isSecureContext){
        navigator.clipboard.writeText(url).then(done).catch(function(){ window.prompt('Copy this link:', url); });
      } else {
        window.prompt('Copy this link:', url);
      }
    });
  }
})();
