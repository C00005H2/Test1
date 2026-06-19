import subprocess
import os

def upload_to_git(repo_url, commit_message="Upload via Python", branch="main"):
    try:
        if not os.path.exists(".git"):
            subprocess.run(["git", "init"], check=True)
            print("Initialized local Git repository.")

        subprocess.run(["git", "add", "."], check=True)
        subprocess.run(["git", "commit", "-m", commit_message], check=False)
        subprocess.run(["git", "branch", "-M", branch], check=True)

        # Configure remote
        remotes = subprocess.run(["git", "remote"], capture_output=True, text=True).stdout
        if "origin" in remotes:
            subprocess.run(["git", "remote", "set-url", "origin", repo_url], check=True)
        else:
            subprocess.run(["git", "remote", "add", "origin", repo_url], check=True)

        print("Pushing to remote...")
        subprocess.run(["git", "push", "-u", "origin", branch], check=True)
        print("Upload complete.")

    except subprocess.CalledProcessError as e:
        print(f"An error occurred: {e}")

if __name__ == "__main__":
    # Replace with your actual repository URL
    REPO_URL = "https://github.com/your-username/your-repo-name.git" 
    upload_to_git(REPO_URL)