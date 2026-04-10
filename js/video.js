var video;

window.addEventListener("load", function() {
	console.log("Good job opening the window")

	video=document.querySelector("#player1")
	video.autoplay=false;
	video.loop=false;

	console.log("Check autoplay and looping.");
	console.log("Autoplay is currently " + video.autoplay);
	console.log("Looping is currently " + video.loop);
});

document.querySelector("#play").addEventListener("click", function() {
	console.log("Play video");

	video.play();

	console.log("Show volumen info");

	document.querySelector("#volume").innerHTML = document.querySelector("#slider").value + "%";
});

document.querySelector("#pause").addEventListener("click", function() {
	console.log("pause video");

	video.pause();

});

document.querySelector("#slower").addEventListener("click", function() {
	console.log("Slow video");

	currentPlaybackRate = video.playbackRate;

	newPlaybackRate = currentPlaybackRate - 0.1;

	video.playbackRate = newPlaybackRate;

	console.log("This is the updated playback rate: " + video.playbackRate);

})

document.querySelector("#faster").addEventListener("click", function() {
	console.log("Speed up video");

	currentPlaybackRate = video.playbackRate;

	newPlaybackRate = currentPlaybackRate + 0.1;

	video.playbackRate = newPlaybackRate;

	console.log("This is the updated playback rate: " + video.playbackRate);

})


document.querySelector("#skip").addEventListener("click", function() {
	console.log("Skip 10 seconds");

	currentTime = video.currentTime;

	newPlaybackTime = currentTime + 10;

	if (newPlaybackTime > video.duration) {
		console.log("Restarting video");
		video.currentTime = 0;
	}
	else {
		video.currentTime = newPlaybackTime;
	}

	console.log("This is the current playback time: " + video.currentTime);

})


document.querySelector("#mute").addEventListener("click", function() {
	console.log("Mute video");

	muteState = video.muted;

	if (muteState === false) {
		video.muted = true;
		document.querySelector("#mute").innerHTML = "Unmute";
		console.log("the video is muted");
	}
	else {
		video.muted = false;
		document.querySelector("#mute").innerHTML = "Mute";
		console.log("the video is unmuted");
	}

})



document.querySelector("#slider").addEventListener("input", function() {
	console.log("Update volume");

	currentVolume = document.querySelector("#slider").value;

	console.log("New volume is: " + currentVolume);

	document.querySelector("#volume").innerHTML = currentVolume + "%";

	newVolume = currentVolume / 100;
	video.volume = newVolume;

});


document.querySelector("#vintage").addEventListener("click", function() {
	console.log("Make the video old school");
	video.className = "video oldSchool";
});

document.querySelector("#orig").addEventListener("click", function() {
	console.log("Make the video original style");
	video.className = "video";
})



