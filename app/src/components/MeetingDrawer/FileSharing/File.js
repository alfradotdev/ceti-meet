import React, { Fragment } from 'react';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import { withRoomContext } from '../../../RoomContext';
import { withStyles } from '@material-ui/core/styles';
import { FormattedMessage } from 'react-intl';
import magnet from 'magnet-uri';
import Typography from '@material-ui/core/Typography';
import Button from '@material-ui/core/Button';
import Avatar from '@material-ui/core/Avatar';
import { blueGrey, deepOrange } from '@material-ui/core/colors';
import CloudDownloadIcon from '@material-ui/icons/CloudDownload';
import IconButton from '@material-ui/core/IconButton';
import SaveIcon from '@material-ui/icons/Save';

const styles = (theme) =>
	({
		root :
		{
			display              : 'flex',
			alignItems           : 'center',
			width                : '100%',
			padding              : theme.spacing(1),
			border              	: '1.5px solid rgba(0, 0, 0, 0.1)',
			'&:not(:last-child)' :
			{
				marginBottom : theme.spacing(1)
			}
		},
		avatar :
		{
			borderRadius : '50%',
			height       : '2rem'
		},
		text :
		{
			margin  : 0,
			padding : theme.spacing(1)
		},
		fileContent :
		{
			display    : 'flex',
			alignItems : 'center'
		},
		fileInfo :
		{
			display    : 'flex',
			alignItems : 'center',
			padding    : theme.spacing(1)
		},
		button :
		{
			marginRight : 'auto'
		},
		orange : {
			color           : theme.palette.getContrastText(deepOrange[500]),
			backgroundColor : deepOrange[500]
		},
		blue : {
			color           : theme.palette.getContrastText(blueGrey[500]),
			backgroundColor : blueGrey[500]
		}
	});

class File extends React.PureComponent
{
	render()
	{
		const {
			self,
			roomClient,
			displayName,
			picture,
			canShareFiles,
			magnetUri,
			file,
			classes,
			avatarName
		} = this.props;

		const name = self ? avatarName : displayName;

		return (
			<div className={classes.root}>
				{(typeof picture !== 'undefined' && picture != null) ?
					<img alt='Peer avatar' className={classes.avatar} src={picture}/>
					:
					<Avatar className={self ? classes.blue : classes.orange}>{self ? displayName : window.avatar.initials(name)}</Avatar>
				}

				<div className={classes.fileContent}>
					{ file.files &&
						<Fragment>
							<Typography className={classes.text}>
								<FormattedMessage
									id='filesharing.finished'
									defaultMessage='File finished downloading'
								/>
							</Typography>

							{ file.files.map((sharedFile, i) => (
								<div className={classes.fileInfo} key={i}>
									<Typography className={classes.text}>
										{sharedFile.name}
									</Typography>
									<Button
										variant='contained'
										component='span'
										className={classes.button}
										onClick={() =>
										{
											roomClient.saveFile(sharedFile);
										}}
									>
										<SaveIcon/>
									</Button>
								</div>
							))}
						</Fragment>
					}
					<Typography className={classes.text}>
						<strong style={{ paddingRight: '5px' }}>{displayName}</strong>
						<FormattedMessage
							id='filesharing.sharedFile'
							defaultMessage='shared a file'
							values={{
								displayName
							}}
						/>
					</Typography>

					{ (!file.active && !file.files) &&
						<div className={classes.fileInfo}>
							<Typography className={classes.text}>
								{ magnet.decode(magnetUri).dn }
							</Typography>
							{ canShareFiles ?
								<IconButton
									aria-label={
										<FormattedMessage
											id='filesharing.download'
											defaultMessage='Download'
										/>
									}
									color='primary'
									onClick={() =>
									{
										roomClient.handleDownload(magnetUri);
									}}
								>
									<CloudDownloadIcon />
								</IconButton>
								:
								<Typography className={classes.text}>
									<FormattedMessage
										id='label.fileSharingUnsupported'
										defaultMessage='File sharing not supported'
									/>
								</Typography>
							}
						</div>
					}

					{ file.timeout &&
						<Typography className={classes.text}>
							<FormattedMessage
								id='filesharing.missingSeeds'
								defaultMessage={
									`If this process takes a long time, there might not 
									be anyone seeding this torrent. Try asking someone to 
									reupload the file that you want.`
								}
							/>
						</Typography>
					}

					{ file.active &&
						<progress value={file.progress} />
					}
				</div>
			</div>
		);
	}
}

File.propTypes = {
	self         	: PropTypes.bool.isRequired,
	roomClient    : PropTypes.object.isRequired,
	magnetUri     : PropTypes.string.isRequired,
	displayName   : PropTypes.string.isRequired,
	avatarName    : PropTypes.string.isRequired,
	picture       : PropTypes.string,
	canShareFiles : PropTypes.bool.isRequired,
	file          : PropTypes.object.isRequired,
	classes       : PropTypes.object.isRequired
};

const mapStateToProps = (state, { magnetUri }) =>
{
	return {
		file          : state.files[magnetUri],
		canShareFiles : state.me.canShareFiles
	};
};

export default withRoomContext(connect(
	mapStateToProps,
	null,
	null,
	{
		areStatesEqual : (next, prev) =>
		{
			return (
				prev.files === next.files &&
				prev.me.canShareFiles === next.me.canShareFiles
			);
		}
	}
)(withStyles(styles)(File)));