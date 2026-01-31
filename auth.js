function googleLogin() {
  const provider = new firebase.auth.GoogleAuthProvider();
  auth.signInWithRedirect(provider);
}

auth.getRedirectResult()
  .then(async (result) => {
    if (!result.user) return;

    const user = result.user;
    const ref = db.collection("users").doc(user.uid);
    const snap = await ref.get();

    if (!snap.exists) {
      await ref.set({
        name: user.displayName,
        email: user.email,
        role: "user",
        premium: false,
        createdAt: new Date()
      });
    }

    alert("Login successful");
  })
  .catch(error => {
    alert(error.message);
  });